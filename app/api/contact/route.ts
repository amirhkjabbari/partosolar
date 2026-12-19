import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { name, email, phone, description } = body;
    
    if (!name || !email || !phone || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    console.log('📧 New Contact Inquiry:');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Phone:', phone);
    console.log('Company:', body.company || 'N/A');
    console.log('Country:', body.country || 'N/A');
    console.log('Project Type:', body.projectType || 'N/A');
    console.log('Capacity:', body.capacity || 'N/A');
    console.log('Interest:', body.interest || 'N/A');
    console.log('Description:', description);

    return NextResponse.json(
      { message: 'Inquiry received successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
