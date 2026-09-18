// // import axios from 'axios'
// // import dotenv from 'dotenv'

// // dotenv.config()


// // const Gemini_KEY= process.env.GEMINI_API_KEY;
// // console.log(Gemini_KEY);


// // const GEMINI_API_ENDPOINT =
// //   "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";


// // export async function getCvIntro(prompt: string) {
// //   try {
// //     const response = await axios.post(`${GEMINI_API_ENDPOINT}?key=${Gemini_KEY}`,
// //       {
// //         contents: [
// //           {
// //             role: "user",
// //             parts: [{ text: prompt }],
// //           },
// //         ],
// //       },
// //       {
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //       }
// //     );

    
// //     const aiResponse = response.data.candidates?.[0]?.content?.parts?.[0]?.text;

// //     if (!aiResponse) throw new Error("No response from Gemini");
// //     return aiResponse;
// //   } catch (error: unknown) {
// //     if (error instanceof Error) {
// //       console.error(error.message);
// //     } else {
// //       console.error(error);
// //     }
// //   }
// // }

// import axios from "axios";
// import dotenv from "dotenv";

// dotenv.config();

// const Gemini_KEY = process.env.GEMINI_API_KEY;
// console.log(Gemini_KEY);




// const GEMINI_API_ENDPOINT =
//   "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

// export async function getCvIntro(prompt: string): Promise<string> {
//   try {
//     const response = await axios.post(
//       `${GEMINI_API_ENDPOINT}?key=${Gemini_KEY}`,
      
//       {
//         contents: [
//           {
//             role: "user",
//             parts: [
//               {
//                 text: prompt,
//               },
//             ],
//           },
//         ],
//       },
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     const aiResponse =
//       response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

//     if (!aiResponse) {
//       throw new Error("No response from Gemini");
//     }

//     return aiResponse;
//   } catch (error: any) {
//     console.error("===== GEMINI ERROR =====");

//     if (error.response) {
//       console.error("Status:", error.response.status);
//       console.error(
//         "Response:",
//         JSON.stringify(error.response.data, null, 2)
//       );
//     } else {
//       console.error(error.message);
//     }

//     throw error;
//   }
// }

import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const Gemini_KEY = process.env.GEMINI_API_KEY;

console.log(
  "Using Gemini key ending:",
  Gemini_KEY?.slice(-6)
);

const GEMINI_API_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

export async function getCvIntro(prompt: string): Promise<string> {
  try {
    const response = await axios.post(
      `${GEMINI_API_ENDPOINT}?key=${Gemini_KEY}`,
      {
        contents: [
          {
            role: "user",
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const aiResponse =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiResponse) {
      throw new Error("No response from Gemini");
    }

    return aiResponse;
  } catch (error: any) {
    console.error("===== GEMINI ERROR =====");

    if (error.response) {
      console.error("Status:", error.response.status);
      console.error(
        "Response:",
        JSON.stringify(error.response.data, null, 2)
      );
    } else {
      console.error(error.message);
    }

    throw error;
  }
}