"use client";
import React from 'react';

type SubtitleVariants = 'primary' | 'secondary'


export type SubtitleItemsProps = {
	text: string,
      variants: SubtitleVariants
}

const SubtitleItems: React.FC<SubtitleItemsProps>  = ({text, variants}) => {

        const variantStyles: Record<SubtitleVariants, string> = {
            primary: ' text-PrimaryBlue ',
            secondary: 'text-White'
      }


	return (
		<h3 className={` font-archivo text-sm md:text-lg ${variantStyles[variants]} `}> {text} </h3>
	);
};

export default SubtitleItems;
