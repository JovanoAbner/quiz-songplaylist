import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET one item
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const item = await prisma.playlistItem.findUnique({
      where: { id: params.id }
    });

    if (!item) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Failed to fetch item" }, { status: 500 });
  }
}

// UPDATE item
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const { title, artist, description } = body;

    const updated = await prisma.playlistItem.update({
      where: { id: params.id },
      data: {
        title: title.trim(),
        artist: artist?.trim() || null,
        description: description?.trim() || null,
      },
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 });
  }
}

// DELETE item
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.playlistItem.delete({ where: { id: params.id } });
    return NextResponse.json({ message: "Item deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
