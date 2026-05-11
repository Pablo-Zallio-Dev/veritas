"use client";
import Image from 'next/image';
import React from 'react';
import arrowDown from '@/public/icons/icon_arrowDown.svg'

export type StatCardProps = {
	quantity: string,
      text: string
}

const StatCard: React.FC<StatCardProps>  = ({ quantity, text }) => {
	return (
		<section className=" flex items-end gap-2 lg:gap-6  ">
                  <p className=" text-Gold text-sm md:text-xl lg:text-5xl font-marcellus "> {quantity} </p>
                  <Image className=' h-9 sm:h-16 lg:h-full ' src={arrowDown} alt={''} />
                  <p className=" font-archivo text-sm md:text-xl text-White font-extralight "> {text} </p>
            </section>
	);
};

export default StatCard;
