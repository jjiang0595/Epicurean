import Head from 'next/head';
import RecipeCarousel from "../components/recipe/carousel/RecipeCarousel";
import HomePage from "../components/layout/HomePage";
export default function Home(props) {
    return (
        <>
            <Head>
                <title>Epicurean - Recipes and More</title>
                <link rel="icon" href="/favicon.ico"/>
            </Head>
            <HomePage/>
            <link rel="preconnect" href="https://fonts.googleapis.com"/>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
            <link
                href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
                rel="stylesheet"/>
            <link rel="preconnect" href="https://fonts.googleapis.com"/>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
            <link
                href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
                rel="stylesheet"/>
        </>

    )
}