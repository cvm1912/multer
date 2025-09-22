# PRISMA SETUP

# Install Packages
* npm install @prisma/client
* npm install --save-dev prisma typescript ts-node @types/node

# Initialize Prisma
* npx prisma init

# Configure PostgreSQL Connection
DATABASE_URL="postgresql://postgres:root@localhost:5432/multer?schema=public"

# Define Schema

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

# Run Migration
* npx prisma migrate dev --name init
* Run Prisma Studio (optional GUI)
* npx prisma studio

# Create Prisma Client File
* create a prisma file in config 

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
export default prisma;

