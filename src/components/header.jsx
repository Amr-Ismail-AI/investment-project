import headerImage from "../assets/investment-calculator-logo.png"

export function Header () {
    return (
        <div id="header">
            <img src={headerImage} alt="Investment-Calculator-Logo" />
            <h1>Investment Calculator</h1>
        </div>
    )
}