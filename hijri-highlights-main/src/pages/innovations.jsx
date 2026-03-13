// innovations.jsx
import React from "react";
import { motion } from "framer-motion";
import { ScrollText, Star } from "lucide-react";

const bidahDays = [
  {
    name: "Shab-e-Barat",
    description: [
      "Date: 15th Sha‘ban",
      "Night of Forgiveness / Fortune",
      "Note: There is no authentic Sunnah for this night",
    ],
  },
  {
    name: "Milad-un-Nabi / Eid-e-Milad",
    description: [
      "Date: 12th Rabi‘ al-Awwal",
      "Celebrating the Prophet ﷺ’s birthday",
      "Note: There is ambiguity on whether the Prophet PBUH was born on 12 Rabi‘ al-Awwal or not, plus no one celebrated it at the time of the Prophet PBUH",
    ],
  },
  {
    name: "Shab-e-Miraj",
    description: [
      "Date: 27th Rajab",
      "Night of Isra’ and Mi’raj",
      "Note: There is no information on when the night of Isra and Mi’raj occurred, plus no one celebrated it at the time of the Prophet PBUH",
    ],
  },
  {
    name: "Over-Fasting Days (Other than Sunnah)",
    description: [
      "Months: Sha‘ban (other than 15th), other arbitrary days",
      "Fasting on days without authentic Sunnah evidence",
      "Note: Over-emphasizing or celebrating these days is considered Bid‘ah",
    ],
  },
  {
    name: "Urs of Saints",
    description: [
      "Annual gatherings at shrines to celebrate saints",
      "Note: These are cultural or spiritual events but have no basis in Islam as prescribed religious observances, hence considered Bid‘ah",
    ],
  },
  {
    name: "Night Before Eid (Shab-e-Eid)",
    description: [
      "Date: Night before 1st Shawwal (Eid al-Fitr) or 10th Dhul-Hijjah (Eid al-Adha)",
      "People sometimes perform extra prayers, fasting, or supplications thinking it’s a particularly blessed night",
      "Note: There is no authentic Sunnah for giving special importance to this night. Any specific rituals or celebrations are considered Bid‘ah",
    ],
  },
];

const Innovations = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto p-8 text-foreground"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center mb-6 space-x-2">
        <Star size={28} className="text-yellow-500" />
        <h1 className="text-3xl font-bold">Common Bid‘ah Days in Pakistan</h1>
      </div>
      <p className="mb-6 text-gray-600">
        The following are common days or practices considered innovations (bid‘ah) in Pakistan. These are not prescribed in the Quran or Sunnah and are discouraged:
      </p>

      <div className="space-y-6">
        {bidahDays.map((day, index) => (
          <motion.div
            key={index}
            className="p-5 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            whileHover={{ scale: 1.02 }}
          >
            {/* Main Heading */}
            <h2 className="text-2xl font-extrabold mb-3 flex items-center space-x-2">
              <span className="text-gray-500 font-bold">{index + 1}.</span>
              <ScrollText size={22} className="text-blue-500" />
              <span>{day.name}</span>
            </h2>

            {/* Material Lines */}
            <div className="text-gray-700 space-y-1 text-sm font-normal">
              {day.description.map((line, idx) => (
                <p key={idx} className="whitespace-pre-wrap break-words">{line}</p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Innovations;