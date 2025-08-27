import styles from './MainNavigation.module.scss';
import Link from "next/link";
import Searchbar from "./Searchbar";
import React, {useContext, useEffect, useState} from "react";
import {useRouter} from "next/router";

export default function MainNavigation() {
    const [windowSize, setWindowSize] = useState([
        0,
        0,
    ]);
    useEffect(() => {
        const handleWindowResize = () => {
            setWindowSize([window.innerWidth, window.innerHeight]);
        };

        window.addEventListener('resize', handleWindowResize);
        return () => {
            window.removeEventListener('resize', handleWindowResize);
        };
    }, []);

    const router = useRouter();

    const excludedRoutes = ['/'].includes(router.pathname);

    return (
        <nav className={styles.header}>
            <div className={styles.header__container}>
                <Link href={'/'} className={styles.header__logo}>Epicurean</Link>
                {!excludedRoutes && <Searchbar />}
                <Link href={'/carousel'} className={styles.header__carousel}>
                    <svg className={styles.header__carousel__icon}>
                        <use href="/sprite.svg#icon-dice" className={styles.header__icon}></use>
                    </svg>
                    <p className={styles.header__carousel__text}>Random Recipe</p>
                </Link>
            </div>
        </nav>
    )
}