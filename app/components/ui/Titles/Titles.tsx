"use client";
import React from 'react';

type TitlesVariants = 'title-90' | 'title-80' | 'title-60'

export type TitlesProps = {
	text: string,
      format: TitlesVariants
}

const Titles: React.FC<TitlesProps>  = ({ text, format = 'title-90'  }) => {

      const variantStyles: Record<TitlesVariants, string> = {
            'title-90' : ' text-5xl md:text-[60px] ',
            'title-80' : ' text-3xl md:text-[50px] ',
            'title-60' : ' text-xl md:text-[30px] '

      }
	return (
		<p className={` font-marcellus ${variantStyles[format]} `}> {text} </p>
	);
};

export default Titles;
