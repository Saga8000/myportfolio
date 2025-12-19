import fs from "fs";
import PDFDocument from "pdfkit";

const doc = new PDFDocument({ margin: 50 });
const outputPath = "public/resume.pdf";
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

doc.font("Helvetica-Bold").fontSize(20).text("SAGAR SABU");
doc.moveDown(0.3);
doc.fontSize(14).text("Junior Machine Learning Engineer", { underline: false });
doc.moveDown(0.5);
doc.font("Helvetica").fontSize(10);
doc.text("Email: sagar50oo812@gmail.com");
doc.text("LinkedIn: linkedin.com/in/sagar-s-647765357");
doc.text("Location: Palakkad, Kerala, India");

doc.moveDown();
doc.font("Helvetica-Bold").fontSize(12).text("SUMMARY");
doc.font("Helvetica").fontSize(10).text(
  "Motivated Junior Machine Learning Engineer with hands-on experience in machine learning, deep learning, and end-to-end ML application development. Skilled in building, training, and deploying models using modern frameworks. Passionate about solving real-world problems using AI, with strong interests in NLP, Computer Vision, and Generative AI."
);

doc.moveDown();
doc.font("Helvetica-Bold").text("EDUCATION");
doc.font("Helvetica").text(
  "Bachelor of Computer Applications (BCA) — Bharathamatha College of Arts and Science, University of Calicut"
);
doc.text("Expected Graduation: March 2025");

doc.moveDown();
doc.font("Helvetica-Bold").text("TECHNICAL SKILLS");
doc.font("Helvetica").text("Programming Languages: Python, C/C++, Java, JavaScript");
doc.text("ML & DL: TensorFlow, PyTorch, Scikit-learn, NLP, OpenCV");
doc.text("Tools & Frameworks: Flask, Jupyter Notebook, Git, Kubernetes, MLOps");
doc.text("Databases: PostgreSQL, MySQL, SQLite");
doc.text("Data Visualization: Matplotlib, Seaborn");

doc.moveDown();
doc.font("Helvetica-Bold").text("PROJECTS");
doc.font("Helvetica-Bold").text("Ringworm Detection App (Nov 2024 – Feb 2025)");
doc.font("Helvetica").text("• Designed and trained a CNN-based image classification model using TensorFlow, achieving 92% accuracy.");
doc.text("• Built a Flask-based API for real-time image inference.");
doc.text("• Implemented version control and CI practices for reproducibility and deployment.");

doc.moveDown(0.5);
doc.font("Helvetica-Bold").text("Stock Price Predictor");
doc.font("Helvetica").text("• Developed a time-series forecasting system using historical stock market data.");
doc.text("• Implemented regression and LSTM-based models for price prediction.");
doc.text("• Visualized trends and predictions using Matplotlib and Seaborn.");

doc.moveDown(0.5);
doc.font("Helvetica-Bold").text("Customer Churn Prediction System");
doc.font("Helvetica").text("• Built a machine learning model to predict customer churn using structured datasets.");
doc.text("• Performed data cleaning, feature engineering, and model evaluation.");
doc.text("• Applied classification algorithms to improve prediction accuracy and business insights.");

doc.moveDown();
doc.font("Helvetica-Bold").text("INTERNSHIPS");
doc.font("Helvetica-Bold").text("Data Science Intern — Softronics (May 2024 – Oct 2024 | 6 Months)");
doc.font("Helvetica").text("• Developed predictive machine learning models using Scikit-learn and TensorFlow.");
doc.text("• Worked on time-series forecasting and anomaly detection tasks.");
doc.text("• Assisted in data preprocessing, feature engineering, and model evaluation.");
doc.text("• Collaborated with senior engineers during model reviews and optimization.");

doc.moveDown(0.5);
doc.font("Helvetica-Bold").text("Web Development Intern — Hexcent Pvt Ltd (Apr 2024 – May 2024)");
doc.font("Helvetica").text("• Developed web applications using Python and Django.");
doc.text("• Gained hands-on experience with Django architecture and backend development.");
doc.text("• Learned core concepts of web application development and deployment.");

doc.moveDown();
doc.font("Helvetica-Bold").text("CERTIFICATIONS & ACHIEVEMENTS");
doc.font("Helvetica").text("• Workshop on Robotics – EL ROBO");
doc.text("• Workshop on Cyber Security – CYFOTOK");
doc.text("• Second Prize – Project Idea Presentation");
doc.text("• AI/ML Hackathon Participant – Real-time deployment using LLMs and Computer Vision");

doc.moveDown();
doc.font("Helvetica-Bold").text("SOFT SKILLS");
doc.font("Helvetica").text("Teamwork · Time Management · Critical Thinking · Adaptability · Problem Solving");

(doc.end(),
stream.on("finish", () => {
  console.log(`Resume generated at ${outputPath}`);
}));
