"use client";
import Image from 'next/image';
import React from 'react';
import { SubtitleItems } from '../SubtitleItems';


export type CardExpertProps = {
      name: string,
      position: string,
      image: string
}

const CardExpert: React.FC<CardExpertProps> = ({ name, position, image }) => {
      return (
            <section className=" w-75 border  ">
                  <section className="relative w-full h-110 mb-6">
                        <Image className='absolute object-cover w-full' src={image} alt={''} fill />
                  </section>
                  <SubtitleItems text={name} variants={'secondary'} />
                  <p className=" text-ItemBlue text-sm "> {position} </p>
            </section>
      );
};

export default CardExpert;
