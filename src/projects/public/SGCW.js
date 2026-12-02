import Project from "../../project";
import PicOne from '../../img/SGCW/StainedGlassCW1.png';
import PicTwo from '../../img/SGCW/StainedGlassCW2.png';
import PicThree from '../../img/SGCW/StainedGlassCW3.png';
import PicFour from '../../img/SGCW/StainedGlassCW4.png';
// import { techJavaScript, techHTML, techCSS, techReact, techAdobeIllustrator } from "../../technologies/technologies";
import { techJavaScript, techHTML, techCSS, techReact } from "../../technologies/technologies";

const name = "Stained Glass Curiel Windows";
const appType = "Lead Generation Website";
const descriptionShort = "Small client work to help a local stained glass company expand their outreach.";
const description = 
"A prototype for a client's business site " +
"made with focused calls-to-action to meet " +
"the current needs of the company" +
"\n\nCustom icons made with Adobe Illustrator";

const SGCW = new Project(
    3,
    "Public",
    "sgcw",
    name,
    appType,
    descriptionShort,
    description,
    [   {id: "one", url: PicOne}, 
        {id: "two", url: PicTwo}, 
        {id: "three", url: PicThree}, 
        {id: "four", url: PicFour}],
    "",
    "",
    // "https://github.com/JacobMarq/stained-glass-cw",
    // "https://jacobmarq.github.io/stained-glass-cw/",
    [techReact, techJavaScript, techHTML, techCSS],
    "",
    "N",
    "Y"
);

export default SGCW;
