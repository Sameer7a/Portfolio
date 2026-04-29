import requests
import sys

latex_code = r"""\documentclass[letterpaper,11pt]{article}

\usepackage{latexsym}
\usepackage[empty]{fullpage}
\usepackage{titlesec}
\usepackage{marvosym}
\usepackage[usenames,dvipsnames]{color}
\usepackage{verbatim}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{fancyhdr}
\usepackage[english]{babel}
\usepackage{tabularx}
\usepackage{fontawesome5}
\usepackage[scale=0.90,lf]{FiraMono}

% Colors
\definecolor{light-grey}{gray}{0.83}
\definecolor{dark-grey}{gray}{0.3}
\definecolor{text-grey}{gray}{.08}
\definecolor{main-blue}{RGB}{0, 102, 204} 
\definecolor{id-green}{RGB}{0, 102, 0} % Dark Green for IDs

% Custom underline for links
\usepackage{contour}
\usepackage[normalem]{ulem}
\renewcommand{\ULdepth}{1.8pt}
\contourlength{0.8pt}
\newcommand{\myuline}[1]{%
  \uline{\phantom{#1}}%
  \llap{\contour{white}{#1}}%
}

% Custom font: helvetica-style
\usepackage{tgheros}
\renewcommand*\familydefault{\sfdefault} 
\usepackage[T1]{fontenc}

\pagestyle{fancy}
\fancyhf{} 
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}

% Adjust margins
\addtolength{\oddsidemargin}{-0.5in}
\addtolength{\evensidemargin}{0in}
\addtolength{\textwidth}{1in}
\addtolength{\topmargin}{-.5in}
\addtolength{\textheight}{1.0in}

\urlstyle{same}
\raggedbottom
\raggedright
\setlength{\tabcolsep}{0in}

% Sections formatting - Blue Underline
\titleformat {\section}{
    \bfseries \vspace{2pt} \raggedright \large 
}{}{0em}{}[\color{main-blue} {\titlerule[2pt]} \vspace{-4pt}]

% Custom commands
\newcommand{\resumeItem}[1]{
  \item\small{
    {#1 \vspace{-1pt}}
  }
}

\newcommand{\resumeSubheading}[4]{
  \vspace{-1pt}\item
    \begin{tabular*}{\textwidth}[t]{l@{\extracolsep{\fill}}r}
      \textbf{#1} & {\color{dark-grey}\small #2}\vspace{1pt}\\ 
      \textit{#3} & {\color{dark-grey} \small #4}\\ 
    \end{tabular*}\vspace{-4pt}
}

\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=0in, label={}]}
\newcommand{\resumeSubHeadingListEnd}{\end{itemize}}
\newcommand{\resumeItemListStart}{\begin{itemize}}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{0pt}}

\color{text-grey}

%-------------------------------------------
%%%%%%  RESUME STARTS HERE  %%%%%%%%%%%%%%%%

\begin{document}

%----------HEADING----------
\begin{center}
    {\Huge \textbf{SAMEER ALAM}} \\ \vspace{2pt}
    {\small \color{main-blue} \textbf{AI and FULL STACK DEVELOPER}} \\ \vspace{5pt}
    \small 
    
    \hspace{1pt} {\color{id-green}\faPhone \hspace{2pt} \texttt{+91 6396837334}} \hspace{1pt} $|$ 
    \hspace{1pt} {\color{id-green}\faEnvelope \hspace{2pt} \texttt{mohdsameeralam24@gmail.com}} \hspace{1pt} $|$ 
    \hspace{1pt} {\color{id-green}\faLinkedin \hspace{2pt} \href{https://www.linkedin.com/in/sameer-alam-a14797314}{\myuline{sameer-alam}}} 
    \\ \vspace{2pt}
    \hspace{1pt} {\color{id-green}\faGithub \hspace{2pt} \href{https://github.com/Sameer7a}{\myuline{Sameer7a}}} \hspace{1pt} $|$
    \hspace{1pt} {\color{id-green}\faYoutube \hspace{2pt} \texttt{expressvtu4all}} \hspace{1pt} $|$
    \hspace{1pt} \faMapMarker* \hspace{2pt}\texttt{Bangalore, India}
    \\ \vspace{-3pt}
\end{center}

%-----------EXPERIENCE-----------
\section{EXPERIENCE}
  \resumeSubHeadingListStart
    \resumeSubheading
      {YouTube}{April 2025 -- Present}
      {Creator (@expressvtu4all)}{Bangalore, India}
      \resumeItemListStart
        \resumeItem{Grew channel to \textbf{2.5K+ subscribers} within 1 year; produced 300+ educational videos on technology and productivity.}
        \resumeItem{Simplified complex Computer Science and Mathematics concepts through structured video tutorials, achieving high engagement and positive feedback from the student community.}
        \resumeItem{Designed a Notion workflow to streamline video production and roadmapping; boosted content output efficiency by 20\%.}
        \resumeItem{Mastered the full content lifecycle: curriculum planning, scriptwriting, video production using Wondershare Filmora, and audience analytics via YouTube Studio.}
      \resumeItemListEnd
  \resumeSubHeadingListEnd

%-----------PROJECTS-----------
\section{PROJECTS}
  \resumeSubHeadingListStart
    \resumeSubheading
      {BidZo -- Real-Time Auction Platform}{} 
      {React.js, Supabase, Tailwind CSS, Razorpay}{}
      \resumeItemListStart
        \resumeItem{Architected a full-stack, serverless auction platform supporting role-based access for sellers to create listings and buyers to engage in live bidding.}
        \resumeItem{Engineered real-time bid synchronization utilizing \textbf{Supabase Realtime} subscriptions, delivering instant UI updates across all clients without page reloads.}
        \resumeItem{Designed a normalized \textbf{PostgreSQL} database schema enforced with \textbf{Row Level Security (RLS)} to validate bid increments and ensure data integrity.}
        \resumeItem{Integrated \textbf{Razorpay} payment gateway for secure transaction processing and automated order workflows post-auction.}
      \resumeItemListEnd
  \resumeSubHeadingListEnd

%-----------EDUCATION-----------
\section{EDUCATION}
  \resumeSubHeadingListStart
    \resumeSubheading
      {Sambhram Institute of Technology}{Bangalore, Karnataka, India}
      {Bachelor of Engineering in Computer Science}{2023 -- 2027}
      \resumeItemListStart
        \resumeItem{\textbf{Relevant Coursework}: Data Structures, Design and Analysis of Algorithms, Discrete Mathematics, Automata Theory (DFA/NFA), Java, and DBMS.}
      \resumeItemListEnd
  \resumeSubHeadingListEnd

%-----------ACHIEVEMENTS-----------
\section{ACHIEVEMENTS}
 \begin{itemize}[leftmargin=0.15in, label={}]
    \small{\item{
     \textbf{MetaCode Finalist}{: National-level finalist in MetaCode, a competitive coding event organized by the \textbf{Department of Metallurgical and Materials Engineering, IIT Kharagpur} during COMPOSIT.} \\
     
     \textbf{Content Milestone}{: Reached 2,500+ subscribers and 500,000+ views on YouTube by providing educational value to engineering students.} \\
     \textbf{Certifications}{: Completed the Google Cloud Digital Leader and Meta Front-End Developer Professional Certificates.}
    }}
 \end{itemize}

%-----------TECHNICAL SKILLS-----------
\section{TECHNICAL SKILLS}
 \begin{itemize}[leftmargin=0.15in, label={}]
    \small{\item{
     \textbf{Languages}{: Java, Python, C++, JavaScript, TypeScript, SQL, HTML5, CSS3} \\
     \textbf{Frameworks}{: Next.js, React.js, Node.js, Express.js, Tailwind CSS, TensorFlow, LangGraph} \\
     \textbf{Cloud \& Databases}{: Google Cloud, MongoDB, Supabase, PostgreSQL, Firebase, Docker} \\
     \textbf{AI \& Video Tools}{: Generative AI, RAG Pipelines, Prompt Engineering, NLP, DaVinci Resolve, OBS, GitHub}
    }}
 \end{itemize}

\end{document}"""

print("Sending LaTeX to compilation server...")
files = {
    'filecontents[]': ('resume.tex', latex_code.encode('utf-8'), 'application/x-tex')
}
data = {
    'filename[]': 'resume.tex',
    'engine': 'pdflatex',
    'return': 'pdf'
}

try:
    response = requests.post('https://texlive.net/cgi-bin/latexcgi', files=files, data=data)
    if response.status_code == 200:
        if response.content.startswith(b'%PDF'):
            with open('public/Sameer.resume.pdf', 'wb') as f:
                f.write(response.content)
            print("Successfully compiled and saved Sameer.resume.pdf!")
        else:
            print("Failed to compile. Server returned text:")
            print(response.content[:500].decode('utf-8'))
    else:
        print(f"Failed with status code: {response.status_code}")
except Exception as e:
    print(f"Error: {e}")
