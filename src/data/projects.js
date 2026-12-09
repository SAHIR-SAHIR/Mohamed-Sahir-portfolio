// Optional fields per project:
//   technologies: string[]            shown only when filled in
//   images: { src, alt }[]            real screenshots only, e.g. { src: '/projects/cobs-1.png', alt: 'COBS order list' }
export const projects = [
  {
    id: 'roifo-metrology',
    number: '06',
    featured: true,
    title: 'ROIFO Optical Metrology & Defect Inspection System',
    type: 'Industrial Computer Vision & Full Stack Application',
    summary:
      'An industrial computer vision solution for underwater object defect inspection, optical measurement and automated video inspection.',
    overview:
      'I worked on an industrial computer vision solution covering underwater object defect inspection, optical measurement and automated video inspection workflows.',
    problem:
      'Inspecting underwater objects calls for clearer imagery, measurements in physical units and a repeatable way to review video.',
    solution:
      'An application combining an interactive measurement canvas, a video inspection pipeline and computer vision processing behind a web and desktop interface.',
    contributionNote:
      'Areas of work on this system. It was an engineering effort at ROIFO, and this list is not a claim of sole authorship.',
    contributions: [
      {
        title: 'Optical Metrology & 2-Point Measurement',
        items: [
          'Interactive measurement canvas',
          'Runtime mm/px scale calibration',
          'Coordinate mapping',
          'ΔX and ΔY calculations',
          'Pixel span and vector angle calculation',
          'Physical distance in mm/cm',
        ],
      },
      {
        title: 'Video Inspection Pipeline',
        items: [
          'OpenCV and FFmpeg integration',
          'Video sampling at 1 FPS',
          'CLAHE-based image enhancement',
          'Live annotated frame streaming',
          'Processing progress tracking',
          'Inspected video export',
        ],
      },
      {
        title: 'Computer Vision Engineering',
        items: [
          'Defect detection workflows',
          'Image segmentation and restoration pipelines',
          'ONNX Runtime optimization',
          'PyTorch-based computer vision development',
          'Industrial inspection workflow integration',
        ],
      },
    ],
    features: [
      '2-point optical measurement',
      'Automated video inspection',
      'Defect detection workflows',
      'Inspected video export',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'OpenCV',
      'FFmpeg',
      'PyTorch',
      'ONNX Runtime',
      'PostgreSQL',
      'SQLite',
      'Docker',
      'Tauri',
    ],
    architecture: [
      { title: 'Client', text: 'Next.js, React and TypeScript, packaged for desktop with Tauri' },
      { title: 'API', text: 'Python and FastAPI backend' },
      { title: 'Vision', text: 'OpenCV, FFmpeg, PyTorch and ONNX Runtime' },
      { title: 'Data & Delivery', text: 'PostgreSQL, SQLite and Docker' },
    ],
    workflowTitle: 'Video inspection workflow',
    workflow: [
      'Video input',
      '1 FPS sampling',
      'CLAHE enhancement',
      'Defect inspection',
      'Annotated stream',
      'Video export',
    ],
    images: [],
  },
  {
    id: 'email-campaign',
    number: '01',
    title: 'Email Campaign Management System',
    type: 'Internal Business Application',
    summary: 'An internal application for managing email campaigns within the company.',
    overview: 'Developed an internal email campaign management application for company usage.',
    problem: 'The company needed its own application for creating and managing email campaigns.',
    solution:
      'A business-oriented application that brings campaign creation and management into one workflow.',
    contributions: [
      {
        title: 'Development',
        items: [
          'Campaign creation and management workflows',
          'Backend and frontend integration',
          'Business-oriented application development',
        ],
      },
    ],
    features: [
      'Email campaign management',
      'Campaign creation',
      'Campaign management workflows',
    ],
    workflowTitle: 'Core workflow',
    workflow: ['Create campaign', 'Manage campaign'],
    technologies: [],
    images: [],
  },
  {
    id: 'd-man',
    number: '02',
    title: 'D-Man | Chicken Shop Management Portal',
    type: 'Client Business Management Platform',
    summary: 'A business management portal for a chicken retail business in Malaysia.',
    overview:
      'Developed a business management portal for a chicken retail business in Malaysia, covering its day-to-day workflow.',
    problem:
      'A retail operation has to coordinate orders, stock, deliveries and staff attendance.',
    solution:
      'A single portal with separate admin and delivery staff logins to manage those workflows.',
    contributions: [
      {
        title: 'Development',
        items: [
          'Business management portal development',
          'Admin and delivery staff access',
          'Order, stock, delivery and attendance workflows',
        ],
      },
    ],
    features: [
      'Admin login',
      'Delivery staff login',
      'Order management',
      'Stock and inventory management',
      'Delivery management',
      'Employee attendance management',
    ],
    workflowTitle: 'Business areas',
    workflow: ['Orders', 'Inventory', 'Delivery', 'Attendance'],
    technologies: [],
    images: [],
  },
  {
    id: 'cobs',
    number: '03',
    title: 'COBS | Chicken Wholesale Management System',
    type: 'Client Enterprise Management Application',
    summary: 'A centralized management portal for a chicken wholesale business in Malaysia.',
    overview:
      'Developed a comprehensive management portal for a chicken wholesale business in Malaysia.',
    problem:
      'Wholesale operations involve several roles and processes that need to stay coordinated.',
    solution:
      'A centralized platform with role-based login that supports administration, orders, stock, delivery and attendance.',
    contributions: [
      {
        title: 'Development',
        items: [
          'Management portal development',
          'Role-based access',
          'Multiple business operations in one platform',
        ],
      },
    ],
    features: [
      'Role-based login system',
      'Admin management',
      'Delivery management',
      'Order processing',
      'Inventory and stock management',
      'Employee attendance management',
    ],
    workflowTitle: 'Centralized operations',
    workflow: ['Administration', 'Orders', 'Stock', 'Delivery', 'Attendance'],
    technologies: [],
    images: [],
  },
  {
    id: 'billing',
    number: '04',
    title: 'Company Billing & Financial Management Software',
    type: 'Internal Enterprise Software',
    summary: 'An internal billing, financial and employee management solution.',
    overview:
      'Worked on an internal company application for billing, financial management and employee administration.',
    problem:
      'Billing documents, company accounts and employee records need to be managed accurately.',
    solution:
      'A business-oriented application covering invoicing, quotations, accounts, attendance and payslips.',
    contributions: [
      {
        title: 'Areas of work',
        items: [
          'Billing and financial management workflows',
          'Employee, attendance and payslip management',
        ],
      },
    ],
    features: [
      'Multi-currency support',
      'Invoice generation',
      'Quotation generation',
      'Financial data management',
      'Company accounts management',
      'Employee management',
      'Attendance tracking',
      'Payslip management',
    ],
    workflowTitle: 'Document flow',
    workflow: ['Quotations', 'Invoices', 'Accounts'],
    technologies: ['React', 'TypeScript', 'PHP', 'MySQL'],
    images: [],
  },
  {
    id: 'corporate-site',
    number: '05',
    title: 'Corporate Company Website',
    type: 'Corporate Web Application',
    summary: "Development and maintenance of the company's official website.",
    overview: "Worked on developing and maintaining the company's official website.",
    problem:
      'A company website has to present the business clearly across devices and stay maintained.',
    solution: 'A responsive website with a professional interface and a maintainable structure.',
    contributions: [
      {
        title: 'Areas of work',
        items: [
          'Responsive frontend development',
          'Professional UI implementation',
          'Website architecture',
          'Frontend and backend integration where applicable',
        ],
      },
    ],
    features: ['Responsive layout', 'Professional UI', 'Ongoing maintenance'],
    technologies: [],
    images: [],
  },
]