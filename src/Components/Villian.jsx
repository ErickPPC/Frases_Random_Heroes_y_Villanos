import './Villian.css';
import { useState } from 'react';

function Villian({ villian, phrases, setMessaje }) {
	const handleClick = () => {
		const phraseObj = phrases.find((p) => p.author === villian.author);
		const phra = phraseObj ? phraseObj.phrase : 'No phrase found';
		setMessaje({ author: villian.author, phrase: phra });
	};
	return (
		<div className="villian-container">
			<h2 className="villian-title">Villanos</h2>
			<div className="villian-left">
				<img
					className="villian-image"
					src={villian.src}
					alt={villian.author}
					onClick={handleClick}
					style={{ cursor: 'pointer' }}
				/>
				<p className="villian-name">{villian.author}</p>
			</div>
		</div>
	);
}
export default Villian;
