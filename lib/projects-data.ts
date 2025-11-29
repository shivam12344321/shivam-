export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "aws-s3",
    title: "Deploy Website on S3 ",
    description: "A machine learning model that analyzes Twitter data to determine sentiment. Uses NLP techniques with BERT for classification.",
    image: "aws.jpg",
    category: "web service",
    tags: ["S3", "Web Hosting(static)"],
    githubUrl: "",
    demoUrl: ""
  },
  {
    id: "aws-database",
    title: "Create Database on Aws",
    description: "Created an AWS RDS MySQL Database with automated backups, security groups, subnet groups, and encryption.",
    image: "database.jpg",
    category: "AWS-Database",
    tags: ["mariadb", "AWS-RDS"],
    githubUrl: "",
    demoUrl: ""
  },
  {
    id: "ec2-website",
    title: "Deploy Web App on EC2",
    description: "Deployed a full-stack application on Amazon EC2 with NGINX, domain mapping, and SSL using Certbot.",
    image: "aws_ec2.jpg",
    category: "Cloud Deployment",
    tags: ["EC2", "nginx"],
    githubUrl: "",
    demoUrl: ""
  },
  /*
  {
    id: "fraud-detection",
    title: "Credit Card Fraud Detection",
    description: "Comming soon ...",
    image: "https://images.pexels.com/photos/5699475/pexels-photo-5699475.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "Anomaly Detection",
    tags: ["Python", "Random Forest", "XGBoost", "Fraud Detection"],
    githubUrl: "https://github.com/amanraghavkumar/fraud-detection"
  },

  {
    id: "Prompt to Image Generator",
    title: "Prompt to Image Generator",
    description: "This is a simple project where you can enter a text prompt and get an image generated from it using AI.",
    image: "lion_image.jpg",
    category: "Image Generator",
    tags: ["Python", "Torch", "Transformers","Diffusers"],
    githubUrl: "https://github.com/amanraghavkumar/image_generator"
  },

  {
    id: "chatbot-assistant",
    title: "AI Chatbot Assistant",
    description: "Smart AI Chatbot Assistant – ask anything, get instant answers!",
    image: "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    category: "Conversational AI",
    tags: ["Python", "Transformers", "NLP", "Dialog Systems"],
    githubUrl: "https://github.com/amanraghavkumar/chatbot",
    demoUrl: "https://chatbot-pi-fawn.vercel.app/"
  }
    */
];
