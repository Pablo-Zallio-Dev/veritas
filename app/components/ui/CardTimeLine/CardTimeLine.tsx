"use client";
import React from 'react';
import { SubtitleItems } from '../SubtitleItems';
import { LineGold } from '../LineGold';
import Image from 'next/image';
import iconItem from '@/public/icons/icon_itemTime.svg'
//import { LineGold } from '../LineGold';

export type CardTimeLineProps = {
      title: string,
      text: string,
      year: string,
      reverse?: boolean
}

const CardTimeLine: React.FC<CardTimeLineProps> = ({ title, text, year, reverse }) => {
      return (
            <section className=" w-max  h-90 ">
                  <section className={` flex ${ reverse ?' flex-col-reverse ' :' flex-col ' } w-max `}>
                        <section className=" w-1/2 ml-15 h-20 ">
                              <SubtitleItems text={title} />
                              <p className=" max-w-52.75 font-archivo text-xs md:text-sm text-GreyText  "> {text} </p>
                        </section>
                        <section className=" relative flex items-center h-6.5 my-12 ">
                              <Image className=' absolute z-500 ml-15 ' src={iconItem} alt={''} />
                              <LineGold />
                        </section>
                         <p className=" h-20 ml-15 text-4xl md:text-6xl font-marcellus text-Gold "> {year} </p>
                  </section>
            </section>
      )
};

export default CardTimeLine;


/* 



<section className=" relative snap-center w-full  ">
                  <LineGold />
                  <section className=" px-6 md:mx-40 snap-center  ">
                        <SubtitleItems text={title} />
                        <p className=" mb-25 max-w-52.75 font-archivo text-xs md:text-sm text-GreyText  "> {text} </p>
                        <section className=" pt-4 border     ">
                              <Image className=' absolute top-1/2 -translate-y-1/2 z-300  ' src={iconItem} alt={''} />
                        </section>
                        <p className=" text-4xl md:text-6xl font-marcellus text-Gold "> {year} </p>
                  </section>
            </section>
            
            
            
            */