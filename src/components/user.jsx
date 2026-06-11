import { useState } from "react"

export function UserInput ({ onChange , userInput }) {
    return (
        <main id="user-input">
        <div className="input-group">
            <div>
                <label>INITIAL INVESTMENT</label>
                <input
                type="number"
                required 
                value={userInput.initialInvestment}
                onChange={(event) => onChange("initialInvestment" , event.target.value)}/>
                <label>ANNUAL INVESTMENT</label>
                <input
                type="number"
                required
                value={userInput.annualInvestment}
                onChange={(event) => onChange("annualInvestment" , event.target.value)}/>
            </div>
            <div>
                <label>EXPECTED RETURN</label>
                <input
                type="number"
                required
                value={userInput.expectedReturn}
                onChange={(event) => onChange("expectedReturn" , event.target.value)}/>
                <label>DURATION</label>
                <input
                type="number"
                required
                value={userInput.duration}
                onChange={(event) => onChange("duration" , event.target.value)}/>
            </div>
        </div>
        </main>

    )
}