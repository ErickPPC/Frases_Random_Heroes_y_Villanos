import { useState } from 'react';
import phraseHero from '../data/phrase_hero.json';
import phraseVillian from '../data/phrase_villian.json';
import Heroes from '../Components/Heroes';
import Villian from '../Components/Villian';
import './Card1.css';

function Card1({ messaje, reloadImg }) {
	if (!messaje.phrase) return null;
	return (
		<div className="card1-container">
			<div>
				<h4 className="card1-phrase">" {messaje.phrase} "</h4>
				<p className="card1-author">Autor: {messaje.author}</p>
			</div>
			<button className="card1-button" type="button" onClick={reloadImg}>
				Recarga
			</button>
		</div>
	);
}

export default Card1;
