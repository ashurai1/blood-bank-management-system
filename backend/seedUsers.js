import mongoose from "mongoose";
import dotenv from "dotenv";
import Donor from "./models/donorModel.js";
import Admin from "./models/adminModel.js";
import Facility from "./models/facilityModel.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.error(err));

const seedUsers = async () => {
  try {
    // --- Seed Admin ---
    await Admin.deleteMany({ email: "ashwani@admin.com" });
    const admin = new Admin({
      name: "Ashwani Rai",
      email: "ashwani@admin.com",
      password: "ashwani",
      role: "admin",
    });
    await admin.save();
    console.log("Admin seeded successfully: ashwani@admin.com / ashwani ✅");

    // --- Seed Donor ---
    await Donor.deleteMany({ email: "donor@test.com" });
    const donor = new Donor({
      fullName: "Test Donor",
      email: "donor@test.com",
      password: "donor123",
      phone: "9876543210",
      role: "donor",
      address: {
        street: "123 Donor St",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400001",
      },
      bloodGroup: "O+",
      age: 25,
      gender: "Male",
      weight: 70,
    });
    await donor.save();
    console.log("Donor seeded successfully: donor@test.com / donor123 ✅");

    // --- Seed Lab (Facility) ---
    await Facility.deleteMany({ email: "lab@test.com" });
    const lab = new Facility({
      name: "Test Lab",
      email: "lab@test.com",
      password: "lab123",
      phone: "9876543211",
      emergencyContact: "9876543212",
      address: {
        street: "456 Lab Ave",
        city: "Pune",
        state: "Maharashtra",
        pincode: "411001",
      },
      registrationNumber: "LAB12345",
      facilityType: "blood-lab",
      documents: {
        registrationProof: {
          url: "https://example.com/doc.pdf",
          filename: "doc.pdf"
        }
      },
      status: "approved"
    });
    await lab.save();
    console.log("Lab seeded successfully: lab@test.com / lab123 ✅");

    process.exit();
  } catch (error) {
    console.error("Error seeding users:", error);
    process.exit(1);
  }
};

seedUsers();
