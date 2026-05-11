"use client";
import Image from 'next/image';
import React from 'react';
import { SubtitleItems } from '../SubtitleItems';
import { BtnLearnMore } from '../BtnLearnMore';

export type CardExpertiseProps = {
      image: string,
      description: string,
      title: string
}

const CardExpertise: React.FC<CardExpertiseProps> = ({ image, description, title }) => {
      return (
            <section className=" w-full max-w-100  ">
                  <section className=" relative w-full h-70  ">
                        <Image className=' absolute object-cover w-full  ' src={image} alt={''} fill />
                  </section>
                  <section className=" pt-7 pb-10 ">
                  <p className=" pb-2 text-GreyText   "> {description} </p>
                  <SubtitleItems text={title} variants={'primary'} />
                  </section>
                  <BtnLearnMore title={'learnmore'} />
            </section>
      );
};

export default CardExpertise;
