"use client";
import React from 'react';
import iconArrow from '../../../../public/icons/icon_arrowBtn.svg'
import Image from 'next/image';

export type BtnLearnMoreProps = {
	title: string,
      white?: boolean
}

const BtnLearnMore: React.FC<BtnLearnMoreProps>  = ({title, white}) => {
	return (
		<section className=" flex items-center  ">
                  <h2 className={` font-archivo text-xs md:text-sm uppercase ${ !white ? ' text-PrimaryBlue ' : ' text-White '} `}> {title} </h2>
                  <Image src={iconArrow} alt={'Icono'} />
            </section>
	);
};

export default BtnLearnMore;
