import { Request, Response } from "express";
import prisma from "../config/prisma";

// Controller to handle file upload and save user data
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;


    // Access uploaded files
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
 
    // Get filenames or set to empty string if not provided
    const profilePic = files?.profilePic?.[0]?.filename || '';
    const document = files?.document?.[0]?.filename || '';

    if(!name || !email ||!profilePic || !document) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, profile picture, and document are required.'
      });
    } 

    const user = await prisma.user.create({
      data: {
        name,
        email,
        profilePic,
        document
      }
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        profilePic: profilePic ? `/uploads/${profilePic}` : null,
        document: document ? `/uploads/${document}` : null
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create user',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};