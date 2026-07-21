// export default function FloatingInput({
//   id,
//   label,
//   type = "text",
//   placeholder = " ",
//   required = false,
//   className = "",
//   isTextArea =false,
//   ...props
// }) {
//   return (
//     !isTextArea ? (
//       <div className="relative w-full">
//         <input
//           id={id}
//           type={type}
//           placeholder={placeholder}
//           required={required}
//           className={`peer w-1/2 rounded-2xl !border !border-gray-300 !bg-transparent !p-4 !m-4 text-foreground outline-none transition-all duration-200
//           focus:border-primary
//           ${className}`}
//           {...props}
//         />
  
//         <label
//           htmlFor={id}
//           className="
//             absolute left-6 top-8 !bg-transparent px-4
//             text-foreground-secondary
//             pointer-events-none
//             transition-all duration-200
  
//             peer-placeholder-shown:top-4
//             peer-placeholder-shown:left-8
//             peer-placeholder-shown:text-base
  
//             peer-focus:-top-2
//             peer-focus:text-xs
//             peer-focus:text-primary
  
//             peer-valid:-top-2
//             peer-valid:text-xs
//             peer-valid:text-primary
//           "
//         >
//           {label}
//         </label>
//       </div>
//     : (
//         <div className="relative w-full">
//         <textarea
//           id={id}
//           type={type}
//           placeholder={placeholder}
//           required={required}
//           className={`peer w-1/2 rounded-2xl !border !border-gray-300 !bg-transparent !p-4 !m-4 text-foreground outline-none transition-all duration-200
//           focus:border-primary
//           ${className}`}
//           {...props}
//         />
  
//         <label
//           htmlFor={id}
//           className="
//             absolute left-6 top-8 !bg-transparent px-4
//             text-foreground-secondary
//             pointer-events-none
//             transition-all duration-200
  
//             peer-placeholder-shown:top-4
//             peer-placeholder-shown:left-8
//             peer-placeholder-shown:text-base
  
//             peer-focus:-top-2
//             peer-focus:text-xs
//             peer-focus:text-primary
  
//             peer-valid:-top-2
//             peer-valid:text-xs
//             peer-valid:text-primary
//           "
//         >
//           {label}
//         </label>
//       </div>
//     )
//     ) 
//   );
// }
export default function FloatingInput({
  id,
  label,
  type = "text",
  placeholder = " ",
  required = false,
  className = "",
  isTextArea = false,
  ...props
}) {
  const inputClass = `
    peer w-full rounded-2xl border !border-gray-300 !bg-transparent
    !p-4 !my-4 text-foreground outline-none transition-all duration-200
    focus:border-primary
    ${className}
  `;



  return (
    <div className="relative w-full">
      {isTextArea ? (
        <textarea
          id={id}
          name={props.name ?? id}
          placeholder={placeholder}
          required={required}
          className={`${inputClass} min-h-[120px] resize-none`}
          {...props}
        />
      ) : (
        <input
          id={id}
          name={props.name ?? id}
          type={type}
          placeholder={placeholder}
          required={required}
          className={inputClass}
          {...props}
        />
      )}

      <label
        htmlFor={id}
        className="
          absolute left-2 -top-2 !bg-transparent !px-2 text-sm
          text-foreground-secondary pointer-events-none
          transition-all duration-200

          peer-placeholder-shown:top-8
          peer-placeholder-shown:text-base

          peer-focus:-top-2
          peer-focus:text-sm
          peer-focus:text-white
        "
      >
        {label}
      </label>
    </div>
  );
}