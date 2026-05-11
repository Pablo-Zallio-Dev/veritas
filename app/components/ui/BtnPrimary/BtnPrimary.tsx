"use client";
import React from 'react';

type ButtonVariants = 'primary' | 'secondary' | 'golden'

export type BtnPrimaryProps = {
      text: string
      variants?: ButtonVariants
      
}

const BtnPrimary: React.FC<BtnPrimaryProps>  = ({ text, variants = 'primary' }) => {

      const variantStyles: Record<ButtonVariants, string> = {
            primary: ' border border-PrimaryBlue bg-transparent text-PrimaryBlue ',
            secondary: ' bg-PrimaryBlue text-White ',
            golden: ' bg-Gold text-White '
      }

      
	return (
		<button className={` w-max py-2.5 md:py-3.5 px-5 md:px-7 font-archivo text-xs md:text-base font-semibold uppercase ${variantStyles[variants]} `} > {text} </button>
	);
};

export default BtnPrimary;
