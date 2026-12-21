import { Component, computed, inject, input, signal } from '@angular/core';
import { MediaDetails } from '../../models/movies-tv-book/media.model';
import { InternCard } from '../../components/intern-card/intern-card';

@Component({
  imports: [InternCard],
  selector: 'app-favorites',
  styleUrl: './favorites.css',
  templateUrl: './favorites.html',
})
export class Favorites {
  visibleFilteredMedia: MediaDetails[] = [
    // Données de test temporaires (inspirées de TMDB), à remplacer par les vrais favoris
    {
      id: '27205',
      mediaType: 'movie',
      title: 'Inception',
      author: {
        name: ['Christopher Nolan'],
        type: 'Réalisateur·rice',
      },
      releaseDate: '2010-07-15',
      duration: {
        duration: 148,
        type: 'min',
      },
      description:
        "Dom Cobb est un voleur expérimenté dans l'art périlleux de l'extraction : sa spécialité consiste à s'approprier les secrets les plus précieux d'un individu, enfouis au plus profond de son subconscient, pendant qu'il rêve.",
      providerUrl: 'https://www.themoviedb.org/movie/27205-inception/watch?locale=FR',
      casting: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
      rating: 8.4,
      imageUrl: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
      imageKind: 'poster',
      genres: ['Action', 'Science-Fiction', 'Aventure'],
      bookInfo: null,
    },
    {
      id: '157336',
      mediaType: 'movie',
      title: 'Interstellar',
      author: {
        name: ['Christopher Nolan'],
        type: 'Réalisateur·rice',
      },
      releaseDate: '2014-11-05',
      duration: {
        duration: 169,
        type: 'min',
      },
      description:
        "Alors que la Terre se meurt, une équipe d'explorateurs franchit un trou de ver récemment découvert pour dépasser les limites de l'espace et trouver une nouvelle planète habitable.",
      providerUrl: 'https://www.themoviedb.org/movie/157336-interstellar/watch?locale=FR',
      casting: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
      rating: 8.4,
      imageUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      imageKind: 'poster',
      genres: ['Aventure', 'Drame', 'Science-Fiction'],
      bookInfo: null,
    },
    {
      id: '496243',
      mediaType: 'movie',
      title: 'Parasite',
      author: {
        name: ['Bong Joon-ho'],
        type: 'Réalisateur·rice',
      },
      releaseDate: '2019-05-30',
      duration: {
        duration: 133,
        type: 'min',
      },
      description:
        "Toute la famille de Ki-taek est au chômage. Elle s'intéresse fortement au train de vie de la richissime famille Park. Un jour, leur fils réussit à se faire recommander pour donner des cours particuliers d'anglais chez les Park.",
      providerUrl: 'https://www.themoviedb.org/movie/496243-parasite/watch?locale=FR',
      casting: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik'],
      rating: 8.5,
      imageUrl: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
      imageKind: 'poster',
      genres: ['Comédie', 'Thriller', 'Drame'],
      bookInfo: null,
    },
  ];
}
