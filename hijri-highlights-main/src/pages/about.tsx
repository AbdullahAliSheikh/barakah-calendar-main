// About.tsx
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const About: React.FC = () => {
  const paragraphRef = useRef<HTMLDivElement>(null);
  const [paraHeight, setParaHeight] = useState(0);

  // Measure paragraph height
  useEffect(() => {
    if (paragraphRef.current) {
      setParaHeight(paragraphRef.current.offsetHeight);
    }
  }, []);

  return (
    <motion.div
      id="root"
      className="max-w-5xl mx-auto p-8 text-foreground"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-8">
        About Me and the Story of My Web App
      </h1>

      {/* Side-by-side layout */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Photo */}
        <motion.div
          className="flex-shrink-0 w-full md:w-2/5"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <img
            src="newlogo.png"
            alt="Abdullah Ali Sheikh"
            className="w-full object-cover"
            style={{ height: paraHeight || "auto" }} // match paragraph height
          />
        </motion.div>

        {/* Paragraph */}
        <div
          ref={paragraphRef}
          className="card flex-1 bg-background/50 rounded-xl shadow-md p-6"
        >
          <p className="text-lg leading-relaxed">
            I am <strong>Abdullah Ali Sheikh</strong>, a frontend web developer and a student at the <strong>University of Lahore</strong>. I have noticed that nowadays, many innovations, such as <strong>Eid Milad-un-Nabi</strong> and <strong>Shab-e-Barat</strong>, have become common in Pakistan. Many Muslims are unsure about what is truly part of the <strong>Deen</strong> and what is not. Another issue is that people often do not know which actions are recommended on these special days. To address this, I created <strong>Barakah Calendar</strong>, an Islamic calendar that highlights all the holy days in Islam along with the recommended actions for each day. All the information in the calendar is carefully derived from the <strong>Quran</strong> and <strong>Sunnah</strong>, information about the most common <strong> innovations </strong> we celebrate as Islamic festivals in Pakistan is also available on this web app.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default About;

// import React from "react";
// import { motion } from "framer-motion";

// const About: React.FC = () => {
//   return (
//     <motion.div
//       id="root"
//       className="max-w-5xl mx-auto p-8 text-foreground"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.8 }}
//     >
//       {/* Heading */}
//       <h1 className="text-4xl font-bold text-center mb-8">
//         About Me and the Story of My Web App
//       </h1>

//       {/* Side-by-side layout */}
//       <div className="flex flex-col md:flex-row items-start gap-8">
//         {/* Photo */}
//         <motion.div
//           className="flex-shrink-0 w-full md:w-1/3"
//           whileHover={{ scale: 1.02 }}
//           transition={{ type: "spring", stiffness: 300, damping: 15 }}
//         >
//           <img
//             src="/myphoto6.png"
//             alt="Abdullah Ali Sheikh"
//             className="w-full h-full object-cover"
//             style={{ height: "100%" }} // Will match paragraph height
//           />
//         </motion.div>

//         {/* Paragraph */}
//         <div className="card flex-1 p-6 bg-background/50 rounded-xl shadow-md">
//           <p className="text-lg leading-relaxed">
//             I am <strong>Abdullah Ali Sheikh</strong>, a frontend web developer and a student at the <strong>University of Lahore</strong>. I have noticed that nowadays, many innovations, such as <strong>Eid Milad-un-Nabi</strong> and <strong>Shab-e-Barat</strong>, have become common in Pakistan. Many Muslims are unsure about what is truly part of the <strong>Deen</strong> and what is not. Another issue is that people often do not know which actions are recommended on these special days. To address this, I created <strong>Barakah Calendar</strong>, an Islamic calendar that highlights all the holy days in Islam along with the recommended actions for each day. All the information in the calendar is carefully derived from the <strong>Quran</strong> and <strong>Sunnah</strong>.
//           </p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default About;
