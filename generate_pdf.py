from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.colors import HexColor

doc = SimpleDocTemplate("public/Sameer.resume.pdf", pagesize=letter, rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=40)
styles = getSampleStyleSheet()
story = []

styles.add(ParagraphStyle(name='CenterTitle', parent=styles['Heading1'], alignment=TA_CENTER, fontName="Helvetica-Bold", fontSize=24, spaceAfter=5))
styles.add(ParagraphStyle(name='CenterSub', parent=styles['Normal'], alignment=TA_CENTER, fontName="Helvetica-Bold", fontSize=12, textColor=HexColor('#0066cc')))
styles.add(ParagraphStyle(name='Contact', parent=styles['Normal'], alignment=TA_CENTER, fontSize=10, textColor=HexColor('#444444'), spaceAfter=20, linkUnderline=1))
styles.add(ParagraphStyle(name='Section', parent=styles['Heading2'], fontName="Helvetica-Bold", fontSize=14, textColor=HexColor('#000000'), spaceBefore=15, spaceAfter=5))
styles.add(ParagraphStyle(name='ItemHeader', parent=styles['Normal'], fontName="Helvetica-Bold", fontSize=11, spaceAfter=2))
styles.add(ParagraphStyle(name='ItemSub', parent=styles['Normal'], fontName="Helvetica-Oblique", fontSize=10, textColor=HexColor('#444444'), spaceAfter=5))
styles.add(ParagraphStyle(name='MyBullet', parent=styles['Normal'], fontSize=10, leftIndent=15, spaceAfter=5))

story.append(Paragraph("SAMEER ALAM", styles['CenterTitle']))
story.append(Paragraph("AI and FULL STACK DEVELOPER", styles['CenterSub']))

contact_html = (
    '<a href="tel:+916396837334" color="#0066cc">+91 6396837334</a> | '
    '<a href="mailto:mohdsameeralam24@gmail.com" color="#0066cc">mohdsameeralam24@gmail.com</a> | '
    'LinkedIn: <a href="https://www.linkedin.com/in/sameer-alam-a14797314" color="#0066cc">sameer-alam</a> | '
    'GitHub: <a href="https://github.com/Sameer7a" color="#0066cc">Sameer7a</a><br/>'
    'Bangalore, India'
)
story.append(Paragraph(contact_html, styles['Contact']))

def add_section(title):
    story.append(Paragraph(title, styles['Section']))
    story.append(HRFlowable(width="100%", thickness=1, color=HexColor('#0066cc'), spaceAfter=10))

add_section("EXPERIENCE")
story.append(Paragraph("YouTube Creator (@expressvtu4all)", styles['ItemHeader']))
story.append(Paragraph("April 2025 - Present | Bangalore, India", styles['ItemSub']))
for item in [
    "Grew channel to 2.5K+ subscribers within 1 year; produced 300+ educational videos on technology and productivity.",
    "Simplified complex Computer Science and Mathematics concepts through structured video tutorials.",
    "Designed a Notion workflow to streamline video production and roadmapping; boosted content output efficiency by 20%.",
    "Mastered the full content lifecycle: curriculum planning, scriptwriting, video production, and audience analytics."
]:
    story.append(Paragraph(f"• {item}", styles['MyBullet']))

add_section("PROJECTS")
story.append(Paragraph("BidZo – Real-Time Auction Platform", styles['ItemHeader']))
story.append(Paragraph("React.js, Supabase, Tailwind CSS, Razorpay", styles['ItemSub']))
for item in [
    "Architected a full-stack, serverless auction platform supporting role-based access for sellers and live bidding.",
    "Engineered real-time bid synchronization utilizing Supabase Realtime subscriptions.",
    "Designed a normalized PostgreSQL database schema enforced with Row Level Security (RLS).",
    "Integrated Razorpay payment gateway for secure transaction processing."
]:
    story.append(Paragraph(f"• {item}", styles['MyBullet']))

add_section("EDUCATION")
story.append(Paragraph("Sambhram Institute of Technology", styles['ItemHeader']))
story.append(Paragraph("Bachelor of Engineering in Computer Science | 2023 - 2027 | Bangalore, India", styles['ItemSub']))
story.append(Paragraph("• Relevant Coursework: Data Structures, Design and Analysis of Algorithms, Discrete Mathematics, Java, DBMS.", styles['MyBullet']))

add_section("ACHIEVEMENTS")
story.append(Paragraph("• MetaCode Finalist: National-level finalist in MetaCode organized by IIT Kharagpur.", styles['MyBullet']))
story.append(Paragraph("• Content Milestone: Reached 2,500+ subscribers and 500,000+ views on YouTube.", styles['MyBullet']))
story.append(Paragraph("• Certifications: Completed the Google Cloud Digital Leader and Meta Front-End Developer Professional Certificates.", styles['MyBullet']))

add_section("TECHNICAL SKILLS")
story.append(Paragraph("<b>Languages:</b> Java, Python, C++, JavaScript, TypeScript, SQL, HTML5, CSS3", styles['MyBullet']))
story.append(Paragraph("<b>Frameworks:</b> Next.js, React.js, Node.js, Express.js, Tailwind CSS, TensorFlow, LangGraph", styles['MyBullet']))
story.append(Paragraph("<b>Cloud & Databases:</b> Google Cloud, MongoDB, Supabase, PostgreSQL, Firebase, Docker", styles['MyBullet']))
story.append(Paragraph("<b>AI & Video Tools:</b> Generative AI, RAG Pipelines, Prompt Engineering, NLP, DaVinci Resolve, OBS, GitHub", styles['MyBullet']))

doc.build(story)
