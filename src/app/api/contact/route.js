export async function POST(request) {
    const data = await request.json();
    // Send to your backend/email service here
    console.log('Contact form data:', data);
    return Response.json({ success: true });
}
