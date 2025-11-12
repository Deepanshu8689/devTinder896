import React from "react";

const ConnectionCard = ({ user }) => {
  const { firstName, lastName, photoUrl, about, age, gender } = user;

  return (
    <div className="flex justify-center items-center my-4">
      <div className="w-82 h-65 bg-base-200 rounded-2xl p-4 flex flex-col items-center text-center">
        
        {/* Profile Image */}
        <img
          className="w-20 h-20 object-cover rounded-full border-4 border-base-300 shadow-md"
          src={photoUrl}
          alt={`${firstName} ${lastName}`}
        />

        {/* Name */}
        <h2 className="mt-3 text-lg font-bold text-base-content">
          {firstName + " " + lastName}
        </h2>

        {/* Age & Gender */}
        {age && gender && (
          <p className="text-sm text-base-content opacity-70 mt-1">
            {age}, {gender}
          </p>
        )}

        {/* About Section */}
        <p className="text-xs text-base-content opacity-80 mt-3 line-clamp-4">
          {about}
        </p>

        {/* Action Button */}
        {/* <button className="mt-auto px-4 py-2 bg-primary text-white rounded-lg shadow-md hover:bg-primary/80 transition">
          Connect
        </button> */}
      </div>
    </div>
  );
};

export default ConnectionCard;


// import React from "react";

// const ConnectionCard = ({user}) => {

//     const {firstName, lastName, photoUrl, about, age, gender} = user
//   return (
//     <div className="justify-center w-800px">
//       <ul className="list bg-base-300 rounded-box shadow-md my-1">

//         <li className="list-row">
//           <div>
//             <img
//               className="size-10 rounded-box"
//               src={photoUrl}
//             />
//           </div>
//           <div>
//             <div>{firstName + " " + lastName}</div>
//             <div className="text-xs uppercase font-semibold opacity-60">
//               {age && gender && <p>{age + ", " + gender}</p>}
//             </div>
//           </div>
//           <p className="list-col-wrap text-xs">
//             {about}
//           </p>
//         </li>

//       </ul>
//     </div>
//   );
// };

// export default ConnectionCard;
