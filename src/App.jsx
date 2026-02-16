import './App.css'
import Button from "./Button.jsx";
import Articles from "./Articles.jsx";
import Footer from "./Footer.jsx"
import bag1 from "./assets/bag_1.png";
import bag2 from "./assets/bag_2.png";
import bag3 from "./assets/bag_3.png";
import bag4 from "./assets/bag_4.png";
import brand from "./assets/brand.png"
import story from "./assets/our_story.png"

function App() {
    return (
        <>
            <h1>Handbags & Purses</h1>
            <nav>
                <Button textLabel="to the collection"/>
                <Button textLabel="shop all bags"/>
                <Button textLabel="pre-orders"/>
            </nav>
            <main>
                <Articles image={bag1} label="Best seller" name="The handy bag" price="400"/>
                <Articles image={bag2} label="Best eller" name="The stylish bag" price="250"/>
                <Articles image={bag3} label="New collection" name="The simple bag" price="300"/>
                <Articles image={bag4} label="New collection" name="The trendy bag" price="150"/>
            </main>
            <footer>
                <Footer title="The brand"
                        paragraph={"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid culpa dolorum enim excepturi, fuga pariatur\n" +
                            "presentium quia sequi similique sunt. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid culpa dolorum enim excepturi, fuga pariatur\n" +
                            "presentium quia segui similique sunt."}/>
                <Footer image={brand}/>
                <Footer image={story}/>
                <Footer title="Our story" paragraph="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis eligendi exercitationem illo, labore laboriosam nihil omnis presentium. Aspernatur cum deleniti excepturi itaque, laboriosam nisi rerum sunt. At
repellendus tenetur veniam!"/>

            </footer>
        </>
    )
}

export default App
