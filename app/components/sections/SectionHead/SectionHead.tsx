"use client";
import React from 'react';
import logo from '@/public/images/logo.svg'
import Image from 'next/image';



const SectionHead: React.FC  = ({}) => {
	return (
		<section className=" relative w-12 h-12 m-4  ">
                  <Image className=' absolute object-contain  ' src={logo} alt={''} fill />
            </section>
	);
};

export default SectionHead;
