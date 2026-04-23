const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Supabase
const supabaseUrl = process.env.SUPABASE_URL || 'https://yddqosgwtgumyjhnwlxe.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlkZHFvc2d3dGd1bXlqaG53bHhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4Njk3MjIsImV4cCI6MjA5MjQ0NTcyMn0.ITs-rL2YAHt2gl8ph4AtPKaOMPFLQRccYHqIro7hijI';
const supabase = createClient(supabaseUrl, supabaseKey);

// ====== 1. AUTH MODULE ======
app.post('/api/auth/register', async (req, res) => {
    const { name, username, email, phone, password } = req.body;

    // 1. Check if username is already taken in the public table
    const { data: existingUser } = await supabase.from('users').select('username').eq('username', username).single();
    if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
    }

    // 2. Register via Supabase Auth (handles password hashing & JWTs securely)
    const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: { name, username, phone }
        }
    });

    if (authError) return res.status(400).json({ error: authError.message });

    // 3. Mirror the user profile to public 'users' table
    if (authData.user) {
        await supabase.from('users').insert([{
            id: authData.user.id,
            name,
            username,
            email,
            phone
        }]);
    }

    res.json({ message: "Account created!", user: authData.user });
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;

    // Authenticate via Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        return res.status(401).json({ error: "Invalid email or password" });
    }

    res.json({
        message: "Login successful",
        user: data.user,
        session: data.session
    });
});

// ====== 2. SERVICES MODULE ======
app.get('/api/services', async (req, res) => {
    const { data, error } = await supabase.from('services').select('*').eq('is_active', true);
    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
});

// ====== 3. BOOKINGS MODULE ======
app.post('/api/bookings', async (req, res) => {
    const r = req.body;
    const booking = {
        customer_name: r.customerName,
        customer_phone: r.customerPhone,
        booking_date: r.bookingDate,
        time_slot: r.timeSlot,
        address: r.address,
        service_name: r.serviceName,
        service_price: r.servicePrice,
        reference_number: "LSH-" + Math.floor(100000 + Math.random() * 900000),
        status: "Pending",
        professional_name: "Rajesh Kumar",
        professional_phone: "+91 99999 99999"
    };

    const { data, error } = await supabase.from('bookings').insert([booking]).select();
    if (error) return res.status(400).json({ error: error.message });

    const saved = data[0];
    res.json({
        message: "Booking confirmed!",
        reference: saved.reference_number,
        booking: {
            ...saved,
            ref: saved.reference_number,
            name: saved.customer_name,
            service: saved.service_name,
            plan: saved.service_price,
            date: saved.booking_date,
            time: saved.time_slot
        }
    });
});

app.get('/api/bookings/track/:ref', async (req, res) => {
    const { data, error } = await supabase.from('bookings').select('*').eq('reference_number', req.params.ref).single();
    if (error || !data) return res.status(400).json({ error: "Booking not found" });

    res.json({
        ...data,
        ref: data.reference_number,
        name: data.customer_name,
        service: data.service_name,
        plan: data.service_price,
        date: data.booking_date,
        time: data.time_slot,
        address: data.address,
        status: data.status
    });
});

app.get('/api/bookings', async (req, res) => {
    const { data, error } = await supabase.from('bookings').select('*');
    if (error) return res.status(400).json({ error: error.message });
    res.json(data.map(d => ({
        ...d,
        id: d.id,
        ref: d.reference_number,
        name: d.customer_name,
        service: d.service_name,
        phone: d.phone,
        date: d.booking_date,
        time: d.time_slot,
        status: d.status
    })));
});

app.put('/api/bookings/:id/status', async (req, res) => {
    const isRef = req.params.id.startsWith('LSH-');
    const query = supabase.from('bookings').update({ status: req.body.status });
    if (isRef) query.eq('reference_number', req.params.id);
    else query.eq('id', req.params.id);

    const { data, error } = await query.select();
    if (error) return res.status(400).json({ error: error.message });
    res.json(data ? data[0] : {});
});

app.delete('/api/bookings/:id', async (req, res) => {
    const isRef = req.params.id.startsWith('LSH-');
    const query = supabase.from('bookings').update({ status: 'Cancelled' });
    if (isRef) query.eq('reference_number', req.params.id);
    else query.eq('id', req.params.id);

    await query;
    res.json({ message: "Booking cancelled" });
});

// ====== 4. PROFESSIONALS MODULE ======
app.post('/api/professionals', async (req, res) => {
    const r = req.body;
    const professional = {
        name: r.name,
        phone: r.phone,
        experience: r.experience,
        domain: r.domain,
        skills: r.skills || '',
        qualification: r.qualification || '',
        status: 'Pending'
    };

    const { data, error } = await supabase.from('professionals').insert([professional]).select();
    if (error) return res.status(400).json({ error: error.message });

    res.json({
        message: "Profile submitted!",
        reference: "LSH-JS-" + String(data[0].id).padStart(6, '0'),
        professional: data[0]
    });
});

app.get('/api/professionals', async (req, res) => {
    const { data, error } = await supabase.from('professionals').select('*');
    if (error) return res.status(400).json({ error: error.message });
    res.json(data.map(d => ({
        ...d,
        id: d.id,
        name: d.name,
        phone: d.phone,
        domain: d.domain,
        skills: d.skills,
        exp: d.experience,
        qual: d.qualification,
        status: d.status
    })));
});

app.put('/api/professionals/:id/approve', async (req, res) => {
    const query = supabase.from('professionals').update({ status: 'Approved' });
    if (req.params.id.length >= 10 && !req.params.id.includes('-')) query.eq('phone', req.params.id);
    else query.eq('id', req.params.id);
    const { data } = await query.select();
    res.json(data ? data[0] : {});
});

app.put('/api/professionals/:id/reject', async (req, res) => {
    const query = supabase.from('professionals').update({ status: 'Rejected' });
    if (req.params.id.length >= 10 && !req.params.id.includes('-')) query.eq('phone', req.params.id);
    else query.eq('id', req.params.id);
    const { data } = await query.select();
    res.json(data ? data[0] : {});
});

// ====== 5. REVIEWS MODULE ======
app.post('/api/reviews', async (req, res) => {
    const r = req.body;
    const reviewData = {
        service_name: r.serviceName,
        reviewer_name: r.reviewerName || 'Customer',
        rating: r.rating,
        review_text: r.reviewText,
        tip_amount: r.tipAmount || 0,
        booking_reference: r.bookingReference || null,
        professional_name: r.professionalName || null
    };
    const { data, error } = await supabase.from('reviews').insert([reviewData]).select();
    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: "Review submitted!", review: data[0] });
});

app.get('/api/reviews', async (req, res) => {
    const { data } = await supabase.from('reviews').select('*');
    const colors = ["#4f46e5", "#0891b2", "#059669", "#dc2626", "#7c3aed"];
    res.json(data.map(d => ({
        ...d,
        name: d.reviewer_name,
        text: d.review_text,
        service: d.service_name,
        stars: d.rating,
        date: d.created_at ? new Date(d.created_at).toLocaleDateString() : 'Recent',
        color: colors[Math.floor(Math.random() * colors.length)]
    })));
});

// ====== 6. CONTACT MODULE ======
app.post('/api/contact', async (req, res) => {
    const r = req.body;
    const contactData = {
        name: r.name,
        phone: r.phone,
        email: r.email,
        topic: r.topic,
        message: r.message
    };
    const { data, error } = await supabase.from('contact_messages').insert([contactData]).select();
    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: "Message received! We'll reply within 24 hours." });
});

app.get('/api/contact', async (req, res) => {
    const { data } = await supabase.from('contact_messages').select('*');
    res.json(data.map(d => ({
        ...d,
        name: d.name,
        topic: d.topic,
        text: d.message,
        unread: true
    })));
});

module.exports = app;