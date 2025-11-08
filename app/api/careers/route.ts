// import { NextRequest, NextResponse } from "next/server";
// import { db } from "@/lib/db";
// import { z } from "zod";

// const insertCareerSchema = z.object({
//   name: z.string(),
//   email: z.string().email(),
//   phone: z.string().optional(),
//   experience: z.string().optional(),
//   area: z.string(),
//   portfolio: z.string().optional(),
//   message: z.string().optional(),
// });

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();
//     const validatedData = insertCareerSchema.parse(body);

//     const application = await db.careerApplication.create({
//       data: validatedData,
//     });

//     return NextResponse.json({
//       success: true,
//       message: "Career application submitted successfully",
//       id: application.id,
//     }, { status: 201 });
//   } catch (error) {
//     if (error instanceof z.ZodError) {
//       return NextResponse.json({
//         success: false,
//         message: "Validation error",
//         errors: error.errors,
//       }, { status: 400 });
//     }
//     return NextResponse.json({
//       success: false,
//       message: "Internal server error",
//     }, { status: 500 });
//   }
// }

// export async function GET() {
//   try {
//     const applications = await db.careerApplication.findMany({
//       orderBy: { createdAt: "desc" },
//     });
//     return NextResponse.json(applications);
//   } catch (error) {
//     return NextResponse.json({
//       success: false,
//       message: "Failed to fetch career applications",
//     }, { status: 500 });
//   }
// }
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z, ZodError } from "zod";

const insertCareerSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string().optional(),
  experience: z.string().optional(),
  area: z.string(),
  portfolio: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = insertCareerSchema.parse(body);

    const application = await db.careerApplication.create({
      data: validatedData,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Career application submitted successfully",
        id: application.id,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation error",
          errors: error.issues, // ✅ now valid
        },
        { status: 400 }
      );
    }

    console.error("Unexpected error in POST /api/careers:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const applications = await db.careerApplication.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(applications);
  } catch (error) {
    console.error("Unexpected error in GET /api/careers:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch career applications",
      },
      { status: 500 }
    );
  }
}

