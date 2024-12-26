import { NextResponse } from 'next/server';
import db from '@/lib/db'; // Prisma client for MongoDB
import bcrypt from "bcrypt";

export async function GET(req, { params }) {
  const { id } = await params;

  try {
    const customer = await db.user.findUnique({
      where: { id },
      include: {
        shippingAddresses: true, // Include related shipping addresses
        orders: true,           // Include orders made by the customer
        profileCoverUrl: true,
      },
    });

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    return NextResponse.json({ customer }, { status: 200 });
  } catch (error) {
    console.error('Error fetching customer:', error.message || error);
    return NextResponse.json({ error: 'Failed to fetch customer' }, { status: 500 });
  }
}


export async function PUT(req, { params }) {
  const { id } = await params;
  const body = await req.json();
  try {
    const existingCustomer = await db.user.findUnique({ where: { id } });
    if (!existingCustomer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    const updatedData = {
      name: body.name ?? existingCustomer.name,
      email: body.email ?? existingCustomer.email,
      password: body.password
        ? await bcrypt.hash(body.password, 10)
        : existingCustomer.password,
      gender: body.gender ?? existingCustomer.gender,
      avatar: body.avatar ?? existingCustomer.avatar,
    };

    // Update customer
    await db.user.update({
      where: { id },
      data: updatedData,
    });

    // Update related models (outside transaction)
    if (body.shippingAddress?.id) {
      await db.shippingAddress.update({
        where: { id: body.shippingAddress.id },
        data: body.shippingAddress,
      });
    }

    if (body.userProfile?.id) {
      await db.userProfile.update({
        where: { id: body.userProfile.id },
        data: body.userProfile,
      });
    }

    return NextResponse.json({ message: 'Customer updated successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error updating customer:', error.message || error);
    return NextResponse.json({ error: 'Failed to update customer' }, { status: 500 });
  }
}




// DELETE Single Customer
export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    const existingCustomer = await db.user.findUnique({ where: { id } });
    if (!existingCustomer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    // Use a transaction to delete related records and the user
    await db.$transaction([
      db.shippingAddress.deleteMany({ where: { userId: id } }), // Delete related shipping addresses
      db.userProfile.deleteMany({ where: { userId: id } }), // Delete related user profile
      db.user.delete({ where: { id } }), // Delete the user
    ]);

    return NextResponse.json({ message: 'Customer deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting customer:', error.message || error);
    return NextResponse.json({ error: 'Failed to delete customer' }, { status: 500 });
  }
}
