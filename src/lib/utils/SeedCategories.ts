// lib/utils/seedCategories.ts
import { CategoryFront } from "@/lib/front/CategoryFront";
import { CategoryCreate } from "@/lib/schema/Category";

export const predefinedCategories: CategoryCreate[] = [
  {
    categoryName: "Check-In",
    description: "Check-in procedures and timings",
  },
  {
    categoryName: "Check-Out",
    description: "Check-out procedures and timings",
  },
  {
    categoryName: "Parking",
    description: "Parking facilities and information",

  },
  {
    categoryName: "Bar & Restaurant",
    description: "Dining options and timings",

  },
  {
    categoryName: "Spa & Wellness",
    description: "Spa services and fitness facilities",
  },
  {
    categoryName: "WiFi & Internet",
    description: "Internet connectivity information",
  },
  {
    categoryName: "Concierge Services",
    description: "Guest assistance and recommendations",
  },
  {
    categoryName: "Housekeeping",
    description: "Room cleaning and maintenance",
    },
];

export async function seedCategories() {
  try {
    const existingCategories = await CategoryFront.getAll();
    
    if (existingCategories.length === 0) {
      console.log("Seeding predefined categories...");
      
      for (const category of predefinedCategories) {
        await CategoryFront.create(category);
      }
      
      console.log("Categories seeded successfully!");
      return true;
    } else {
      console.log("Categories already exist, skipping seed.");
      return false;
    }
  } catch (error) {
    console.error("Failed to seed categories:", error);
    return false;
  }
}