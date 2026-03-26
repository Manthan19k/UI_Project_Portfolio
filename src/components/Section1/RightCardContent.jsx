import React from 'react'

const descriptions = [
  "A passionate Computer Science student focused on building modern, scalable web applications using React. Skilled in creating dynamic user interfaces and reusable components for efficient development.",
  "Strong foundation in JavaScript, enabling the development of interactive and responsive web applications. Experienced in writing clean, efficient code and understanding core programming concepts.",
  "Proficient in crafting structured and visually appealing web pages using HTML and CSS. Focused on responsive design and delivering seamless user experiences across devices.",
  "Experienced in version control using Git and GitHub. Skilled in managing projects, tracking changes, and collaborating efficiently in a professional development environment.",
  "Currently exploring backend development with Node.js. Building foundational knowledge in server-side programming and creating scalable web applications."
]

const RightCardContent = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id + 1}</h2>
            <div>
                <p className='text-shadow-2xs text-xl leading-relaxed text-white mb-14'>{descriptions[props.id]}</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}} className='text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                    <button className='text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent