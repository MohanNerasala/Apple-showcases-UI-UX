export type StoreDeviceType = "iphone" | "ipad" | "macbook";

export interface StoreDeviceData {
  id: StoreDeviceType;
  title: string;
  description: string;
  features: string[];
  price: string;
  buttons: { text: string; primary?: boolean }[];
  specs: { label: string; value: string }[];
  imageFolder: string;
}

export const storeData: Record<StoreDeviceType, StoreDeviceData> = {
  iphone: {
    id: "iphone",
    title: "iPhone",
    description: "Powerful, personal, and built for every moment.",
    features: [
      "A18-class performance for fast everyday use",
      "Advanced camera system for stunning photos and video",
      "All-day battery life",
      "Ceramic Shield front",
      "USB-C connectivity",
      "Built for Apple Intelligence"
    ],
    price: "From $799",
    buttons: [
      { text: "Buy iPhone", primary: true },
      { text: "Compare models" }
    ],
    specs: [
      { label: "Display", value: "Super Retina XDR" },
      { label: "Camera", value: "Advanced dual or pro camera system" },
      { label: "Battery", value: "All-day battery life" },
      { label: "Chip", value: "A18-class performance" }
    ],
    imageFolder: "apple phone"
  },
  ipad: {
    id: "ipad",
    title: "iPad",
    description: "A flexible canvas for work, creativity, streaming, and study.",
    features: [
      "Liquid Retina display",
      "Apple Pencil support",
      "Magic Keyboard support",
      "Fast multitasking with iPadOS",
      "Lightweight design",
      "Great for notes, design, and entertainment"
    ],
    price: "From $349",
    buttons: [
      { text: "Buy iPad", primary: true },
      { text: "Compare iPad models" }
    ],
    specs: [
      { label: "Display", value: "Liquid Retina" },
      { label: "Input", value: "Apple Pencil support" },
      { label: "Keyboard", value: "Magic Keyboard support" },
      { label: "Use", value: "Create, study, stream, work" }
    ],
    imageFolder: "apple tab"
  },
  macbook: {
    id: "macbook",
    title: "MacBook",
    description: "Serious performance in a thin, quiet, all-day laptop.",
    features: [
      "Apple silicon performance",
      "Brilliant Liquid Retina display",
      "Up to all-day battery life",
      "Silent and efficient design",
      "Great for coding, editing, design, and business",
      "macOS productivity ecosystem"
    ],
    price: "From $999",
    buttons: [
      { text: "Buy MacBook", primary: true },
      { text: "Compare Mac models" }
    ],
    specs: [
      { label: "Chip", value: "Apple silicon" },
      { label: "Display", value: "Liquid Retina" },
      { label: "Battery", value: "All-day productivity" },
      { label: "Workflow", value: "Pro apps, coding, editing, business" }
    ],
    imageFolder: "apple laptop"
  }
};
