export type Product = {
  id: string;
  name: string;
  category: 'Frames' | 'Sunglasses' | 'Lenses';
  price: string;
  material: string;
  shape: string;
  imageId: string;
};

export type Testimonial = {
  id: number;
  name: string;
  location: string;
  quote: string;
  imageId: string;
};

export type EyeCareTip = {
    id: number;
    title: string;
    summary: string;
    imageId: string;
}

export type User = {
    id: string;
    name: string;
    email: string;
    memberSince: string;
};

export type Prescription = {
    id: string;
    userId: string;
    patientName: string;
    dateUploaded: string;
    fileName: string;
    fileUrl: string; // In a real app, this would be a secure, temporary URL
};


export const featuredProducts: Product[] = [
  {
    id: '1',
    name: 'The Visionary',
    category: 'Frames',
    price: '$120',
    material: 'Acetate',
    shape: 'Rectangular',
    imageId: 'frame-1',
  },
  {
    id: '2',
    name: 'The Scholar',
    category: 'Frames',
    price: '$145',
    material: 'Tortoiseshell',
    shape: 'Round',
    imageId: 'frame-2',
  },
  {
    id: '3',
    name: 'The Minimalist',
    category: 'Frames',
    price: '$99',
    material: 'Transparent',
    shape: 'Square',
    imageId: 'frame-3',
  },
  {
    id: '4',
    name: 'The Executive',
    category: 'Frames',
    price: '$180',
    material: 'Titanium',
    shape: 'Wire-frame',
    imageId: 'frame-4',
  },
  {
    id: '5',
    name: 'Sunset Aviator',
    category: 'Sunglasses',
    price: '$160',
    material: 'Metal',
    shape: 'Aviator',
    imageId: 'sunglass-1',
  },
  {
    id: '6',
    name: 'Le Chic',
    category: 'Sunglasses',
    price: '$175',
    material: 'Acetate',
    shape: 'Cat-eye',
    imageId: 'sunglass-2',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah L.',
    location: 'New York, NY',
    quote: 'The team at Kwality Optical was incredibly helpful. I found the perfect pair of glasses and the whole process was a breeze!',
    imageId: 'testimonial-1',
  },
  {
    id: 2,
    name: 'Michael B.',
    location: 'Austin, TX',
    quote: 'I love my new sunglasses! The quality is top-notch and they are so stylish. I get compliments everywhere I go.',
    imageId: 'testimonial-2',
  },
  {
    id: 3,
    name: 'Jessica P.',
    location: 'San Francisco, CA',
    quote: "Booking my eye exam and uploading my prescription was so easy on their website. A truly modern and user-friendly experience.",
    imageId: 'testimonial-3',
  },
];

export const eyeCareTips: EyeCareTip[] = [
    {
        id: 1,
        title: "The 20-20-20 Rule",
        summary: "To reduce eye strain, every 20 minutes, look at something 20 feet away for at least 20 seconds.",
        imageId: 'article-1',
    },
    {
        id: 2,
        title: "Protect Your Eyes",
        summary: "Wear sunglasses that block 99% or more of UVA and UVB radiation when you're outdoors.",
        imageId: 'article-2',
    },
    {
        id: 3,
        title: "Eat for Your Eyes",
        summary: "Incorporate foods rich in vitamins C and E, zinc, lutein, and omega-3s into your diet.",
        imageId: 'article-3',
    }
]

export const users: User[] = [
    {
        id: 'usr_1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        memberSince: '2023-01-15'
    },
    {
        id: 'usr_2',
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        memberSince: '2022-11-20'
    },
    {
        id: 'usr_3',
        name: 'Peter Jones',
        email: 'peter.jones@example.com',
        memberSince: '2023-05-10'
    }
];

export const prescriptions: Prescription[] = [
    {
        id: 'pre_1',
        userId: 'usr_1',
        patientName: 'John Doe',
        dateUploaded: '2024-05-20',
        fileName: 'JD_prescription_2024.pdf',
        fileUrl: '#'
    },
    {
        id: 'pre_2',
        userId: 'usr_2',
        patientName: 'Jane Smith',
        dateUploaded: '2024-04-12',
        fileName: 'prescription_jane.jpg',
        fileUrl: '#'
    },
    {
        id: 'pre_3',
        userId: 'usr_1',
        patientName: 'John Doe (Updated)',
        dateUploaded: '2024-07-01',
        fileName: 'John_D_new_rx.pdf',
        fileUrl: '#'
    },
     {
        id: 'pre_4',
        userId: 'usr_3',
        patientName: 'Peter Jones',
        dateUploaded: '2024-06-18',
        fileName: 'jones_peter_vision.pdf',
        fileUrl: '#'
    }
];
