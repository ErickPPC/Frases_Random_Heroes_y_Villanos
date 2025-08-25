import './Heroes.css';
import { useState } from 'react';

function Heroes({ hero, phrases, setMessaje }) {
	const handleClick = () => {
		const phraseObj = phrases.find((p) => p.author === hero.author);
		const phra = phraseObj ? phraseObj.phrase : 'No phrase found';
		setMessaje({ author: hero.author, phrase: phra });
	};

	return (
		<div className="heroes-container">
			<h2 className="heroes-title">Heroes</h2>
			<div className="heroes-left">
				<img
					className="heroes-image"
					src={hero.src}
					alt={hero.author}
					onClick={handleClick}
					style={{ cursor: 'pointer' }}
				/>
				<p className="heroes-name">{hero.author}</p>
			</div>
		</div>
	);
}

export default Heroes;
