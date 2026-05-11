"use client";
import React from 'react';

export type SubtitleProps = {
	text: string,
     
}

const SubtitleSection: React.FC<SubtitleProps>  = ({ text }) => {

    


	return (
		<p className=" font-archivo text-sm md:text-lg uppercase text-Gold "> {text} </p>
	);
};

export default SubtitleSection;
