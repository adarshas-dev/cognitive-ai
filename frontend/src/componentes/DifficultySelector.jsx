import React from "react";

export default function DifficultySelector({
    difficulty,
    setDifficulty
}){

    return(

        <div className="setting-card">

            <div className="setting-title">
                Difficulty
            </div>

            <div className="difficulty-buttons">

                {["easy","medium","hard"].map(level=>(

                    <button
                        key={level}
                        className={
                            difficulty===level
                            ? "difficulty active"
                            : "difficulty"
                        }
                        onClick={()=>setDifficulty(level)}
                    >

                        {level}

                    </button>

                ))}

            </div>

        </div>

    );

}