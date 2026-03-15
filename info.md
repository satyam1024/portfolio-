
\documentclass[a4paper,8pt]{article}

\usepackage{parskip} 
\usepackage{hologo}
\usepackage{fontspec}

%other packages for formatting
\RequirePackage{color}
\RequirePackage{graphicx}
\usepackage[usenames,dvipsnames]{xcolor}
\usepackage[scale=0.9, top=.4in, bottom=.4in]{geometry}

%tabularx environment
\usepackage{tabularx}

%for lists within experience section
\usepackage{enumitem}

% centered version of 'X' col. type
\newcolumntype{C}{>{\centering\arraybackslash}X} 

%to prevent spillover of tabular into next pages
\usepackage{supertabular}
\usepackage{tabularx}
\newlength{\fullcollw}
\setlength{\fullcollw}{0.42\textwidth}

%custom \section
\usepackage{titlesec}				
\usepackage{multicol}
\usepackage{multirow}

%CV Sections inspired by: 
%http://stefano.italians.nl/archives/26
\titleformat{\section}{\Large\scshape\raggedright}{}{0em}{}[\titlerule]
\titlespacing{\section}{1pt}{2pt}{2pt}

%for publications
\usepackage[style=authoryear,sorting=ynt, maxbibnames=2]{biblatex}

%Setup hyperref package, and colours for links
\usepackage[unicode, draft=false]{hyperref}
\color[HTML]{110223}%{1C033C}
\addbibresource{citations.bib}
\setlength\bibitemsep{1em}

%for social icons
\usepackage{fontawesome5}
% \usepackage{times}

% For underline
\usepackage[normalem]{ulem}

\setmainfont{Arial}  % Set it to whatever you like

\begin{document}

% non-numbered pages
\pagestyle{empty} 









\section{Project Work}

\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{Next Destination}} 
\hfill \color[HTML]{4B28A4} \textbf{\href{https://next-destination-nu.vercel.app/}{LINK}} \\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{React, Javascript, Node.js}}}\ \hfill 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
       \item Engineered a web application using React, enabling users to discover over 30 nearby restaurants and tourist attractions within a 10 to 20 km radius.
       \item Created a responsive UI for location and radius selection, seamlessly integrating with an API to fetch restaurant and tourist data.
       \item Visualized fetched destinations on a map with interactive pins, enhancing user experience through real-time updates and accurate data display within 3 seconds.   
    \end{itemize}
\end{minipage}
\end{tabularx}

\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{Nifty 50 Stock Price Prediction}} 
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{Python, Keras, LSTM}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
           \item Developed an LSTM-based model to accurately predict Nifty 50 stock prices, significantly enhancing directional accuracy.
           \item Calculated advanced features such as Garman-Klass volatility, RSI, multi-period returns, and moving averages from over 16 years of stock data to optimize model performance.
           \item Employed Matplotlib for data visualization, illustrating stock patterns and trends over a 16-year period.
           \item Achieved MSE: 0.000189, MAE: 0.0112, RMSE: 0.0138, and R²: 0.969, reflecting a high level of accuracy in price predictions, surpassing the naive baseline.
    \end{itemize}
\end{minipage}
\end{tabularx}

\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{News Sentiment Analysis}} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://news-sentiment-anylasis-123.streamlit.app/}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{Python, Keras, LSTM, CNN}}}\ \hfill \color[HTML]{4B28A4}

\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Conducted sentiment analysis on a news dataset comprising over 5000 entries.
        \item Applied Natural Language Processing (NLP) techniques, including tokenization, stop-word removal, and lemmatization, to clean and prepare text data.
        \item Designed and fine-tuned a hybrid CNN-LSTM model for sentiment classification, attaining 99.5\% accuracy.     
    \end{itemize}
\end{minipage}
\end{tabularx}
 
\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{YouTube Video Summarizer}} 
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{HTML, CSS, JavaScript, OpenAI}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Developed a web application to extract video transcripts from YouTube videos using JavaScript, Node.js, and Axios for API requests, along with Express for web server functionalities.
        \item Leveraged the YouTube API to fetch video captions and integrated the OpenAI API to generate summaries from the obtained transcripts in under 30 seconds.  
    \end{itemize}
\end{minipage}
\end{tabularx}


\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{MultiPlayer Card Game UNO}} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://uno-play.vercel.app/}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{React, Javascript,Node.js,Expree.js,socket.io}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Developed a real-time multiplayer and single-player UNO game using React and Socket.io,supporting both multiplayer and single-player modes with upto 3 AI opponents.
        \item Implemented turn-based gameplay and penalty rules, along with live chat feature for seamless communication, achieving <100ms latency with Node.js and Express.js.
        \item Ensured consistent game state synchronization across all devices, allowing players to enjoy smooth gameplay with real-time updates and interactions.
    \end{itemize}
\end{minipage}
\end{tabularx}


\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{Quick Bite}} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://satyam1024.github.io/Quick-Bite/}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{HTML, CSS, JavaScript}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Designed and developed an interactive website showcasing 16 unique food items using HTML, CSS, and JavaScript, with a responsive layout for seamless browsing on all devices.
        \item Implemented a 5-star review carousel using Swiper.js, displaying 20+ customer testimonials to boost credibility and user engagement.
        \item Built a contact form with input validation for error-free submissions and added a well-organized footer with quick links to 10 key sections, business hours, and location details.

    \end{itemize}
\end{minipage}
\end{tabularx}

\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{Real Estate App} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://github.com/satyam1024/real-estate}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{React Native, TypeScript, Appwrite, NativeWind}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Developed a cross-platform real estate app for browsing and bookmarking properties.
        \item Integrated Appwrite for authentication, database, and cloud storage.
        \item Implemented a seamless UI with NativeWind and optimized navigation with Expo Router.
    \end{itemize}
\end{minipage}
\end{tabularx}



\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{Text2Scenery}} 
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{TensorFlow, Keras, Python, GANs}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Developed a StackGAN-based text-to-image model that can produce 256x256 resolutions of landscapes from textual descriptions.
        \item It uses the idea of two-stage generator networks. In the first generator, images were generated at 64x64, and in the second generator, the image was fine-tuned at 256x256.
        \item The model was trained using a dataset comprising 10,000 images and descriptive captions generated using ViT-GPT2.
    \end{itemize}
\end{minipage}
\end{tabularx}


\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{Zoom Clone App}} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://my-video-conference-app.vercel.app/}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{Next.js, TypeScript, Clerk, GetStream, Tailwind}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item DEngineered a video conferencing platform using Next.js and TypeScript, featuring recording, screen sharing, participant controls, and meeting scheduling.
        \item Integrated secure authentication via Clerk and real-time capabilities with GetStream for smooth, instant interactions.
        \item Crafted a responsive UI with Tailwind CSS, ensuring seamless usability across devices, including personal meeting rooms and access to recordings.
    \end{itemize}
\end{minipage}
\end{tabularx}





\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{Emotion Detection}} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://github.com/satyam1024/Face-emotion-detector}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{Python, TensorFlow/Keras, OpenCV, NumPy, Pandas}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item A CNN model was developed for real-time emotion detection using computer vision and deep learning techniques. 
        \item The model classifies facial emotions into seven categories, achieving 97.18\% training accuracy and 80.16\% validation accuracy.
        \item The model integrated real-time prediction using OpenCV and webcam feed, for live prediction.
    \end{itemize}
\end{minipage}
\end{tabularx}

\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{RideBuddy - Ride Share app}} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://github.com/satyam1024/r}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{React Native, NativeWind, Clerk, Supabase, Geoapify}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Built a cross-platform ride-sharing app enabling users to post and find rides based on travel routes, scaling to support 10,000+ monthly active users. 
        \item Integrated Clerk for secure authentication and Supabase for real-time data synchronization with sub-600ms latency.
        \item Used Geoapify for accurate map rendering, geolocation, and route visualization to enhance navigation.
        \item Styled the interface with NativeWind, ensuring a simple, user-friendly experience tailored to students.
    \end{itemize}
\end{minipage}
\end{tabularx}


\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{2d-metaverse }} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://github.com/satyam1024/r}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{React, TailWind, websocket}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Developed a 2D Metaverse game with multiplayer support, real-time chat, and interactive environments.  
\item Implemented a room system, allowing players to join different virtual spaces, and used WebSockets for fast (under 50ms) player movement and chat.  
\item Deployed the frontend on Vercel and the backend on Render, ensuring a load time under 200ms.   
    \end{itemize}
\end{minipage}
\end{tabularx}






\vspace{0.2 cm}

          \begin{twocolentry}{
            \href{https://summarizer-taupe-two.vercel.app/}{Link}
        }
            \textbf{YouTube Video Summarizer}\end{twocolentry}

        \vspace{0.10 cm}
        \begin{onecolentry}
            \begin{highlights}
                \item Developed a web application to extract video transcripts from YouTube videos using JavaScript, Node.js, and Axios for API requests, along with Express for web server functionalities.
            \item Leveraged the YouTube API to fetch video captions and integrated the OpenAI API to generate summaries from the obtained transcripts in under 30 seconds.  
                \item Tools Used: Reactjs, tailwind, JavaScript, OpenAI
            \end{highlights}
        \end{onecolentry}
        
    \end{itemize}

    
\begin{tabularx}{\linewidth}{ @{}l r@{} }
\color[HTML]{1C033C} \textbf{{NTFS File Recovery Software}} 
\hfill \color[HTML]{4B28A4}\textbf{\href{https://github.com/satyam1024/r}{LINK}}
\\[4pt]
\color[HTML]{371e77}\textbf{\textit{\small{ C++, Windows API}}}\ \hfill \color[HTML]{4B28A4} 
\\[5pt]
\begin{minipage}[t]{\linewidth}
    \begin{itemize}[nosep,after=\strut, leftmargin=2em, itemsep=2pt]
        \item Developed an NTFS file recovery application capable of restoring lost or deleted files by analyzing the Master File Table (MFT).
        \item Implemented advanced parsing algorithms to identify and reconstruct non-resident file attributes.
        \item Optimized disk operations to efficiently handle volumes exceeding 500 GB, improving recovery speed.
        \end{itemize}


\end{minipage}
\end{tabularx}














\end{document}
