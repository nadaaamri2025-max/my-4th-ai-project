// Movie data array containing 9 movies for each category (99 movies total)
const moviesData = [
    // SCI-FI (9 movies)
    {
        title: "The Matrix",
        year: 1999,
        category: "sci-fi",
        description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        imageUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8"
    },
    {
        title: "Inception",
        year: 2010,
        category: "sci-fi",
        description: "A skilled thief is given a chance at redemption if he can pull off an impossible heist: planting an idea in someone's mind through dream-sharing technology.",
        imageUrl: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
        title: "Interstellar",
        year: 2014,
        category: "sci-fi",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival while dealing with the complexities of time dilation.",
        imageUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
        title: "Blade Runner 2049",
        year: 2017,
        category: "sci-fi",
        description: "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard, who's been missing for thirty years.",
        imageUrl: "https://image.tmdb.org/t/p/w500/gajva2L0rTYkZnFtXwh5gvY7jZu.jpg",
        trailerUrl: "https://www.youtube.com/embed/gCcx85zbxz4"
    },
    {
        title: "The Terminator",
        year: 1984,
        category: "sci-fi",
        description: "A human soldier is sent from 2029 to 1984 to stop an almost indestructible cyborg killing machine, sent from the same year, which has been programmed to execute a young woman.",
        imageUrl: "https://image.tmdb.org/t/p/w500/qvktm0BHcnmDpul4Hz01GIazWPr.jpg",
        trailerUrl: "https://www.youtube.com/embed/k64P4l2Wmeg"
    },
    {
        title: "Ex Machina",
        year: 2014,
        category: "sci-fi",
        description: "A young programmer is selected to participate in a ground-breaking experiment in synthetic intelligence by evaluating the human qualities of a highly advanced humanoid A.I.",
        imageUrl: "https://image.tmdb.org/t/p/w500/btbRB7BrD887j5NrvjxceRDmaot.jpg",
        trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        title: "Arrival",
        year: 2016,
        category: "sci-fi",
        description: "A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.",
        imageUrl: "https://image.tmdb.org/t/p/w500/hLudzvGfpi6JlwUnsNhXw0g3uxv.jpg",
        trailerUrl: "https://www.youtube.com/embed/tFMo3UJ4B4g"
    },
    {
        title: "The Fifth Element",
        year: 1997,
        category: "sci-fi",
        description: "In the colorful future, a cab driver unwittingly becomes the central figure in the search for a legendary cosmic weapon to keep Evil and Mr. Zorg at bay.",
        imageUrl: "https://image.tmdb.org/t/p/w500/zaFa1NRZEnFgRTv5OVXkNIZO78O.jpg",
        trailerUrl: "https://www.youtube.com/embed/fQ9RqgcR24g"
    },
    {
        title: "Dune",
        year: 2021,
        category: "sci-fi",
        description: "Paul Atreides leads a rebellion to restore his family's name while preventing a terrible future only he can foresee.",
        imageUrl: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
        trailerUrl: "https://www.youtube.com/embed/n9xhJrPXop4"
    },
    
    // ACTION (9 movies)
    {
        title: "The Dark Knight",
        year: 2008,
        category: "action",
        description: "Batman faces his greatest challenge yet when the Joker emerges to wreak havoc on Gotham City, testing the limits of heroism and justice.",
        imageUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        title: "Mad Max: Fury Road",
        year: 2015,
        category: "action",
        description: "In a post-apocalyptic wasteland, Max teams up with a mysterious woman, Furiosa, to escape from a tyrannical warlord and his army.",
        imageUrl: "https://image.tmdb.org/t/p/w500/hA2ple9q4mT7eH7b9q6yw8bKfFj.jpg",
        trailerUrl: "https://www.youtube.com/embed/hA2ple9q4mT"
    },
    {
        title: "Gladiator",
        year: 2000,
        category: "action",
        description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
        imageUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        trailerUrl: "https://www.youtube.com/embed/owK1qxDselE"
    },
    {
        title: "John Wick",
        year: 2014,
        category: "action",
        description: "An ex-hit-man comes out of retirement to track down the gangsters that took everything from him.",
        imageUrl: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
        trailerUrl: "https://www.youtube.com/embed/2AUmvWm5ZDQ"
    },
    {
        title: "The Avengers",
        year: 2012,
        category: "action",
        description: "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.",
        imageUrl: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        trailerUrl: "https://www.youtube.com/embed/eOrNdBpGMv8"
    },
    {
        title: "Mission: Impossible - Fallout",
        year: 2018,
        category: "action",
        description: "Ethan Hunt and his IMF team, along with some familiar allies, race against time after a mission gone wrong.",
        imageUrl: "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
        trailerUrl: "https://www.youtube.com/embed/wb49-oV0F78"
    },
    {
        title: "Die Hard",
        year: 1988,
        category: "action",
        description: "An NYPD officer tries to save his wife and several others taken hostage by German terrorists during a Christmas party at the Nakatomi Plaza in Los Angeles.",
        imageUrl: "https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg",
        trailerUrl: "https://www.youtube.com/embed/jaJuwKCmJbY"
    },
    {
        title: "The Raid: Redemption",
        year: 2011,
        category: "action",
        description: "A S.W.A.T. team becomes trapped in a tenement run by a ruthless mobster and his army of killers and thugs.",
        imageUrl: "https://image.tmdb.org/t/p/w500/7l9spVeBS7b5Vk9bZJsnS4qXoLN.jpg",
        trailerUrl: "https://www.youtube.com/embed/m6Q7KnXpNOg"
    },
    {
        title: "Kill Bill: Vol. 1",
        year: 2003,
        category: "action",
        description: "After awakening from a four-year coma, a former assassin wreaks vengeance on the team of assassins who betrayed her.",
        imageUrl: "https://image.tmdb.org/t/p/w500/v7TaX8kXMXs5yFFGR41guUDNcnB.jpg",
        trailerUrl: "https://www.youtube.com/embed/7kSuas6mRpk"
    },
    
    // THRILLER (9 movies)
    {
        title: "Se7en",
        year: 1995,
        category: "thriller",
        description: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.",
        imageUrl: "https://image.tmdb.org/t/p/w500/69Sns8WoET6CfaYlIkHbla4l7nC.jpg",
        trailerUrl: "https://www.youtube.com/embed/znmZoVkCjpI"
    },
    {
        title: "The Prestige",
        year: 2006,
        category: "thriller",
        description: "After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.",
        imageUrl: "https://image.tmdb.org/t/p/w500/5MXyQfz8xUP3dIFPTubhTsbFY6N.jpg",
        trailerUrl: "https://www.youtube.com/embed/ijXruSzfGEc"
    },
    {
        title: "Pulp Fiction",
        year: 1994,
        category: "thriller",
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        imageUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqbhY"
    },
    {
        title: "Gone Girl",
        year: 2014,
        category: "thriller",
        description: "With his wife's disappearance having become the focus of the media, a man sees the spotlight turned on him when it's suspected that he may not be innocent.",
        imageUrl: "https://image.tmdb.org/t/p/w500/gdiLTof3rbPDAmPaCf4g6op46bj.jpg",
        trailerUrl: "https://www.youtube.com/embed/2-_-1nJf8Vg"
    },
    {
        title: "Shutter Island",
        year: 2010,
        category: "thriller",
        description: "In 1954, a U.S. Marshal investigates the disappearance of a murderess who escaped from a hospital for the criminally insane.",
        imageUrl: "https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg",
        trailerUrl: "https://www.youtube.com/embed/5iaYLCiq5RM"
    },
    {
        title: "Zodiac",
        year: 2007,
        category: "thriller",
        description: "Between 1968 and 1983, a San Francisco cartoonist becomes an amateur detective obsessed with tracking down the Zodiac Killer.",
        imageUrl: "https://image.tmdb.org/t/p/w500/6Ywk6wJD3gx1f0H4kOz1eR8zj8X.jpg",
        trailerUrl: "https://www.youtube.com/embed/yNncHPl1UXg"
    },
    {
        title: "No Country for Old Men",
        year: 2007,
        category: "thriller",
        description: "Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong and more than two million dollars in cash near the Rio Grande.",
        imageUrl: "https://image.tmdb.org/t/p/w500/nBaqryObP9yoV3wKl2peBON8VDp.jpg",
        trailerUrl: "https://www.youtube.com/embed/38A7WTqQ5w4"
    },
    {
        title: "The Silence of the Lambs",
        year: 1991,
        category: "thriller",
        description: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
        imageUrl: "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
        trailerUrl: "https://www.youtube.com/embed/W6Mm8Sbe__o"
    },
    {
        title: "Parasite",
        year: 2019,
        category: "thriller",
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        imageUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        trailerUrl: "https://www.youtube.com/embed/5xH0HfJHsaY"
    },
    
    // DRAMA (9 movies)
    {
        title: "The Shawshank Redemption",
        year: 1994,
        category: "drama",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        imageUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
        trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco"
    },
    {
        title: "The Godfather",
        year: 1972,
        category: "drama",
        description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        imageUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        trailerUrl: "https://www.youtube.com/embed/UaVTIH8mujA"
    },
    {
        title: "Forrest Gump",
        year: 1994,
        category: "drama",
        description: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
        imageUrl: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
        trailerUrl: "https://www.youtube.com/embed/bLvqoHBptjg"
    },
    {
        title: "Schindler's List",
        year: 1993,
        category: "drama",
        description: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.",
        imageUrl: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
        trailerUrl: "https://www.youtube.com/embed/gG22XNhtnoY"
    },
    {
        title: "Goodfellas",
        year: 1990,
        category: "drama",
        description: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners.",
        imageUrl: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
        trailerUrl: "https://www.youtube.com/embed/qo5jJpHtI1Y"
    },
    {
        title: "The Green Mile",
        year: 1999,
        category: "drama",
        description: "The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift.",
        imageUrl: "https://image.tmdb.org/t/p/w500/velWPhVMQeQKcxggNEU8YmIo52R.jpg",
        trailerUrl: "https://www.youtube.com/embed/Ki4haFrqSrw"
    },
    {
        title: "12 Years a Slave",
        year: 2013,
        category: "drama",
        description: "In the antebellum United States, Solomon Northup, a free black man from upstate New York, is abducted and sold into slavery.",
        imageUrl: "https://image.tmdb.org/t/p/w500/xkbYahstd1g1YqyfNkxh4eJOhMo.jpg",
        trailerUrl: "https://www.youtube.com/embed/z02Ie8wKKRg"
    },
    {
        title: "Whiplash",
        year: 2014,
        category: "drama",
        description: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
        imageUrl: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
        trailerUrl: "https://www.youtube.com/embed/7d_jQycdQGo"
    },
    {
        title: "The Revenant",
        year: 2015,
        category: "drama",
        description: "A frontiersman on a fur trading expedition in the 1820s fights for survival after being mauled by a bear and left for dead by members of his own hunting team.",
        imageUrl: "https://image.tmdb.org/t/p/w500/oXUWEc5i3wYyFnL1Y1e1q9ws1O.jpg",
        trailerUrl: "https://www.youtube.com/embed/LoebZZ8K5N0"
    },
    
    // COMEDY (9 movies)
    {
        title: "The Grand Budapest Hotel",
        year: 2014,
        category: "comedy",
        description: "The adventures of Gustave H, a legendary concierge at a famous European hotel, and Zero Moustafa, the lobby boy who becomes his most trusted friend.",
        imageUrl: "https://image.tmdb.org/t/p/w500/nX5XotM9yprCKarRH4fzOq1VM1J.jpg",
        trailerUrl: "https://www.youtube.com/embed/1Fg5iWmQjwk"
    },
    {
        title: "Superbad",
        year: 2007,
        category: "comedy",
        description: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.",
        imageUrl: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
        trailerUrl: "https://www.youtube.com/embed/4eaZ_48ZYog"
    },
    {
        title: "The Hangover",
        year: 2009,
        category: "comedy",
        description: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing. They make their way around the city in order to find their friend before his wedding.",
        imageUrl: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
        trailerUrl: "https://www.youtube.com/embed/tcdUhdOlz9M"
    },
    {
        title: "Step Brothers",
        year: 2008,
        category: "comedy",
        description: "Two aimless middle-aged losers still living at home are forced against their will to become roommates when their parents marry.",
        imageUrl: "https://image.tmdb.org/t/p/w500/anmJtb9Nsxnp54TkUGAkU2t65Oz.jpg",
        trailerUrl: "https://www.youtube.com/embed/CewglxElBK0"
    },
    {
        title: "Borat",
        year: 2006,
        category: "comedy",
        description: "Kazakh TV talking head Borat is dispatched to the United States to report on the greatest country in the world.",
        imageUrl: "https://image.tmdb.org/t/p/w500/kz3WpzW2PjO9BSKsROqV0G8A2ph.jpg",
        trailerUrl: "https://www.youtube.com/embed/vlnUa_d3zpg"
    },
    {
        title: "Zombieland",
        year: 2009,
        category: "comedy",
        description: "A shy student trying to reach his family in Ohio, a gun-toting tough guy trying to find the last Twinkie, and a pair of sisters trying to get to an amusement park join forces to travel across a zombie-filled America.",
        imageUrl: "https://image.tmdb.org/t/p/w500/8vA6dxBzRqS8r7o4l3z3xjNpbyS.jpg",
        trailerUrl: "https://www.youtube.com/embed/8m9EVP8X7N8"
    },
    {
        title: "Tropic Thunder",
        year: 2008,
        category: "comedy",
        description: "Through a series of freak occurrences, a group of actors shooting a big-budget war movie are forced to become the soldiers they are portraying.",
        imageUrl: "https://image.tmdb.org/t/p/w500/lW0aScgRkYrHdNZpGXp6GTUrJkI.jpg",
        trailerUrl: "https://www.youtube.com/embed/T-6YhRZowgc"
    },
    {
        title: "Anchorman: The Legend of Ron Burgundy",
        year: 2004,
        category: "comedy",
        description: "In the 1970s, an anchorman's stint as San Diego's top-rated newsreader is challenged when an ambitious woman is hired as his co-anchor.",
        imageUrl: "https://image.tmdb.org/t/p/w500/z8LgZO7OQR5VVjBQFDvJbVFOP7U.jpg",
        trailerUrl: "https://www.youtube.com/embed/IPd1S7k9YAU"
    },
    {
        title: "21 Jump Street",
        year: 2012,
        category: "comedy",
        description: "A pair of underachieving cops are sent back to a local high school to blend in and bring down a synthetic drug ring.",
        imageUrl: "https://image.tmdb.org/t/p/w500/kn4FAsfODus7YgXIpHrYhXqTfFx.jpg",
        trailerUrl: "https://www.youtube.com/embed/RLoKtb4c4W0"
    },
    
    // HORROR (9 movies)
    {
        title: "The Shining",
        year: 1980,
        category: "horror",
        description: "A family heads to an isolated hotel for the winter where a sinister presence influences the father into violence, while his psychic son sees horrific forebodings.",
        imageUrl: "https://image.tmdb.org/t/p/w500/9fgh3Ns1iRzlQNYuJyK0ARQZU7w.jpg",
        trailerUrl: "https://www.youtube.com/embed/S014oGZiSdI"
    },
    {
        title: "Get Out",
        year: 2017,
        category: "horror",
        description: "A young African-American visits his white girlfriend's parents for the weekend, where his uneasiness about their reception of him eventually reaches a boiling point.",
        imageUrl: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXxSU7rvyec5.jpg",
        trailerUrl: "https://www.youtube.com/embed/DzfpyUB60YY"
    },
    {
        title: "The Exorcist",
        year: 1973,
        category: "horror",
        description: "When a 12-year-old girl is possessed by a mysterious entity, her mother seeks the help of two priests to save her.",
        imageUrl: "https://image.tmdb.org/t/p/w500/4ucLGcXVVSVnsfkGtbLY4XAius8.jpg",
        trailerUrl: "https://www.youtube.com/embed/YDGw1MTEe9k"
    },
    {
        title: "Hereditary",
        year: 2018,
        category: "horror",
        description: "After the family matriarch passes away, a grieving family is haunted by tragic and disturbing occurrences.",
        imageUrl: "https://image.tmdb.org/t/p/w500/4u1vptE8aXuzb5z4qTQ2dcv8H3V.jpg",
        trailerUrl: "https://www.youtube.com/embed/V6wWKNij_1M"
    },
    {
        title: "The Conjuring",
        year: 2013,
        category: "horror",
        description: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.",
        imageUrl: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
        trailerUrl: "https://www.youtube.com/embed/k10ETZ41q5o"
    },
    {
        title: "It",
        year: 2017,
        category: "horror",
        description: "In the summer of 1989, a group of bullied kids band together to destroy a shape-shifting monster, which disguises itself as a clown and preys on the children of Derry, their small Maine town.",
        imageUrl: "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg",
        trailerUrl: "https://www.youtube.com/embed/FnCdOQsX5kc"
    },
    {
        title: "A Quiet Place",
        year: 2018,
        category: "horror",
        description: "In a post-apocalyptic world, a family is forced to live in silence while hiding from monsters with ultra-sensitive hearing.",
        imageUrl: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
        trailerUrl: "https://www.youtube.com/embed/WR7cc5t7tv8"
    },
    {
        title: "The Ring",
        year: 2002,
        category: "horror",
        description: "A journalist must investigate a mysterious videotape which seems to cause the death of anyone one week to the day after they view it.",
        imageUrl: "https://image.tmdb.org/t/p/w500/doLz9P8Y3wzhG3kVJxqRkW9aFpv.jpg",
        trailerUrl: "https://www.youtube.com/embed/yzR2GY-ewjw"
    },
    {
        title: "Scream",
        year: 1996,
        category: "horror",
        description: "A year after the murder of her mother, a teenage girl is terrorized by a masked killer who targets her and her friends by using horror films as part of a deadly game.",
        imageUrl: "https://image.tmdb.org/t/p/w500/3O3klyyYpAZBBE4n7IngzTomRDp.jpg",
        trailerUrl: "https://www.youtube.com/embed/viVIzJ7V4Hc"
    },
    
    // ROMANCE (9 movies)
    {
        title: "The Notebook",
        year: 2004,
        category: "romance",
        description: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom, but they are soon separated because of their social differences.",
        imageUrl: "https://image.tmdb.org/t/p/w500/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg",
        trailerUrl: "https://www.youtube.com/embed/FC6biTjEyZw"
    },
    {
        title: "La La Land",
        year: 2016,
        category: "romance",
        description: "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
        imageUrl: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
        trailerUrl: "https://www.youtube.com/embed/0pdqf4P9MB8"
    },
    {
        title: "Titanic",
        year: 1997,
        category: "romance",
        description: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
        imageUrl: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        trailerUrl: "https://www.youtube.com/embed/ZQ6klONCq4M"
    },
    {
        title: "Pride & Prejudice",
        year: 2005,
        category: "romance",
        description: "Sparks fly when spirited Elizabeth Bennet meets single, rich, and proud Mr. Darcy. But Mr. Darcy reluctantly finds himself falling in love with a woman beneath his class.",
        imageUrl: "https://image.tmdb.org/t/p/w500/5fSqB8xPDXYebXjOKQI2HSqmLfe.jpg",
        trailerUrl: "https://www.youtube.com/embed/1dYv5u6v55Y"
    },
    {
        title: "Eternal Sunshine of the Spotless Mind",
        year: 2004,
        category: "romance",
        description: "When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories.",
        imageUrl: "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg",
        trailerUrl: "https://www.youtube.com/embed/07-QBnEkgXU"
    },
    {
        title: "Before Sunrise",
        year: 1995,
        category: "romance",
        description: "A young man and woman meet on a train in Europe, and wind up spending one evening together in Vienna. Unfortunately, both know that this will probably be their only night together.",
        imageUrl: "https://image.tmdb.org/t/p/w500/kZ4SRVDl1F0mFXgmdqHpeVr4kfv.jpg",
        trailerUrl: "https://www.youtube.com/embed/9v6X-Dytl0c"
    },
    {
        title: "The Princess Bride",
        year: 1987,
        category: "romance",
        description: "While home sick in bed, a young boy's grandfather reads him a story called The Princess Bride.",
        imageUrl: "https://image.tmdb.org/t/p/w500/n6Ab0J8Qi1f2eRL5aMvgnP7J2s0.jpg",
        trailerUrl: "https://www.youtube.com/embed/VYgcrny2hRs"
    },
    {
        title: "Casablanca",
        year: 1942,
        category: "romance",
        description: "A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover and her fugitive husband escape the Nazis in French Morocco.",
        imageUrl: "https://image.tmdb.org/t/p/w500/5K7cOHoay2mZusSLezBOY0Qxh8a.jpg",
        trailerUrl: "https://www.youtube.com/embed/BkL9l7qovsE"
    },
    {
        title: "500 Days of Summer",
        year: 2009,
        category: "romance",
        description: "Tom Hansen, an architect who writes greeting cards, falls in love with Summer Finn, his boss's new assistant. But Summer doesn't believe in true love.",
        imageUrl: "https://image.tmdb.org/t/p/w500/f9mbM0YMLpYemcWx6o2WeiYQLDP.jpg",
        trailerUrl: "https://www.youtube.com/embed/PsD0NpFSADM"
    },
    
    // ADVENTURE (9 movies)
    {
        title: "Indiana Jones: Raiders of the Lost Ark",
        year: 1981,
        category: "adventure",
        description: "Archaeologist and adventurer Indiana Jones is hired by the U.S. government to find the Ark of the Covenant before the Nazis can obtain its awesome powers.",
        imageUrl: "https://image.tmdb.org/t/p/w500/ceG9VzoRAVGwivFU403Wc3AHRys.jpg",
        trailerUrl: "https://www.youtube.com/embed/XkkzKHCx154"
    },
    {
        title: "Jurassic Park",
        year: 1993,
        category: "adventure",
        description: "A pragmatic paleontologist visiting an almost complete theme park is tasked with protecting a couple of kids after a power failure causes the park's cloned dinosaurs to run loose.",
        imageUrl: "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbN4ahvFFLzMuSK.jpg",
        trailerUrl: "https://www.youtube.com/embed/lc0UehYemQA"
    },
    {
        title: "Pirates of the Caribbean: The Curse of the Black Pearl",
        year: 2003,
        category: "adventure",
        description: "Blacksmith Will Turner teams up with eccentric pirate 'Captain' Jack Sparrow to save his love, the governor's daughter, from Jack's former pirate allies, who are now undead.",
        imageUrl: "https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvnvl.jpg",
        trailerUrl: "https://www.youtube.com/embed/naQr0uTrH_s"
    },
    {
        title: "The Mummy",
        year: 1999,
        category: "adventure",
        description: "At an archaeological dig in the ancient city of Hamunaptra, an American serving in the French Foreign Legion accidentally awakens a mummy who begins to wreak havoc.",
        imageUrl: "https://image.tmdb.org/t/p/w500/eyhgxIVTqkODoqt5TJdSAjqGJhF.jpg",
        trailerUrl: "https://www.youtube.com/embed/h3ptPtxWJRs"
    },
    {
        title: "National Treasure",
        year: 2004,
        category: "adventure",
        description: "A historian races to find the legendary Templar Treasure before a team of mercenaries.",
        imageUrl: "https://image.tmdb.org/t/p/w500/m4rNm5JgDw3GqZm3eVjLrdwMcJp.jpg",
        trailerUrl: "https://www.youtube.com/embed/PQNLfo-SOR4"
    },
    {
        title: "Jumanji: Welcome to the Jungle",
        year: 2017,
        category: "adventure",
        description: "Four teenagers are sucked into a magical video game, and the only way they can escape is to work together to finish the game.",
        imageUrl: "https://image.tmdb.org/t/p/w500/bXrZ5iHBEjH7WMidbUDQ0U2xbmS.jpg",
        trailerUrl: "https://www.youtube.com/embed/2QKg5SZ_35I"
    },
    {
        title: "The Goonies",
        year: 1985,
        category: "adventure",
        description: "A group of young misfits called The Goonies discover an old map and set out on an adventure to find a legendary pirate's long-lost treasure.",
        imageUrl: "https://image.tmdb.org/t/p/w500/eBU7gCjTCj9n2LTxvCSIXXOvHkD.jpg",
        trailerUrl: "https://www.youtube.com/embed/hJ2j4oWdQtU"
    },
    {
        title: "Tomb Raider",
        year: 2018,
        category: "adventure",
        description: "Lara Croft, the fiercely independent daughter of a missing adventurer, must push herself beyond her limits when she discovers the island where her father disappeared.",
        imageUrl: "https://image.tmdb.org/t/p/w500/3zrC5tUiR35rTz9stuIxnU5nPHS.jpg",
        trailerUrl: "https://www.youtube.com/embed/8ndhidEmUbI"
    },
    {
        title: "Back to the Future",
        year: 1985,
        category: "adventure",
        description: "Marty McFly, a 17-year-old high school student, is accidentally sent thirty years into the past in a time-traveling DeLorean invented by his close friend, the maverick scientist Doc Brown.",
        imageUrl: "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
        trailerUrl: "https://www.youtube.com/embed/qvsgGtivCgs"
    },
    
    // FANTASY (9 movies)
    {
        title: "The Lord of the Rings: The Fellowship of the Ring",
        year: 2001,
        category: "fantasy",
        description: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
        imageUrl: "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
        trailerUrl: "https://www.youtube.com/embed/V75dMMIW2B4"
    },
    {
        title: "Harry Potter and the Philosopher's Stone",
        year: 2001,
        category: "fantasy",
        description: "An orphaned boy enrolls in a school of wizardry, where he learns the truth about himself, his family and the terrible evil that haunts the magical world.",
        imageUrl: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
        trailerUrl: "https://www.youtube.com/embed/VyHV0BRtdxo"
    },
    {
        title: "Pan's Labyrinth",
        year: 2006,
        category: "fantasy",
        description: "In the Falangist Spain of 1944, the bookish young stepdaughter of a sadistic army officer escapes into an eerie but captivating fantasy world.",
        imageUrl: "https://image.tmdb.org/t/p/w500/4p1l5r2iz04lQJW4LLaXr0nPPaJ.jpg",
        trailerUrl: "https://www.youtube.com/embed/E7XGNPXdlGQ"
    },
    {
        title: "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe",
        year: 2005,
        category: "fantasy",
        description: "Four kids travel through a wardrobe to the land of Narnia and learn of their destiny to free it with the guidance of a mystical lion.",
        imageUrl: "https://image.tmdb.org/t/p/w500/iREd0rNCjYdf5Ar0vfaW32yrkm.jpg",
        trailerUrl: "https://www.youtube.com/embed/lWKj41HZBXI"
    },
    {
        title: "Stardust",
        year: 2007,
        category: "fantasy",
        description: "In a countryside town bordering on a magical land, a young man makes a promise to his beloved that he'll retrieve a fallen star by venturing into the magical realm.",
        imageUrl: "https://image.tmdb.org/t/p/w500/47pLZ1gr63WaciDfHCpmoiXJlVr.jpg",
        trailerUrl: "https://www.youtube.com/embed/VfYBKDyF-Dk"
    },
    {
        title: "The Wizard of Oz",
        year: 1939,
        category: "fantasy",
        description: "Young Dorothy Gale and her dog Toto are swept away by a tornado from their Kansas farm to the magical Land of Oz, and embark on a quest with three new friends.",
        imageUrl: "https://image.tmdb.org/t/p/w500/4c2e0Br6XjuJLXz6XK6s05zq1iK.jpg",
        trailerUrl: "https://www.youtube.com/embed/1BY0QKKm4Y0"
    },
    {
        title: "Big Fish",
        year: 2003,
        category: "fantasy",
        description: "A frustrated son tries to determine the fact from fiction in his dying father's life.",
        imageUrl: "https://image.tmdb.org/t/p/w500/jxSDqNJb8K4OhyKmvXTyq8eq5lO.jpg",
        trailerUrl: "https://www.youtube.com/embed/jk8L8-A9-Gk"
    },
    {
        title: "The Shape of Water",
        year: 2017,
        category: "fantasy",
        description: "At a top secret research facility in the 1960s, a lonely janitor forms a unique relationship with an amphibious creature that is being held in captivity.",
        imageUrl: "https://image.tmdb.org/t/p/w500/k4FwHlMhuRR5BISY2Gm2QZHlH5Q.jpg",
        trailerUrl: "https://www.youtube.com/embed/XFYWazblaUA"
    },
    {
        title: "Howl's Moving Castle",
        year: 2004,
        category: "fantasy",
        description: "When an unconfident young woman is cursed with an old body by a spiteful witch, her only chance of breaking the spell lies with a self-indulgent yet insecure young wizard.",
        imageUrl: "https://image.tmdb.org/t/p/w500/6pZgH10jhpToPcf0uvyTCPFhWpI.jpg",
        trailerUrl: "https://www.youtube.com/embed/iwROgK94zcM"
    },
    
    // ANIMATION (9 movies)
    {
        title: "Spirited Away",
        year: 2001,
        category: "animation",
        description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
        imageUrl: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
        trailerUrl: "https://www.youtube.com/embed/ByXuk9QqQkk"
    },
    {
        title: "Toy Story",
        year: 1995,
        category: "animation",
        description: "A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him as top toy in a boy's room.",
        imageUrl: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
        trailerUrl: "https://www.youtube.com/embed/v-PjgYDrg70"
    },
    {
        title: "Up",
        year: 2009,
        category: "animation",
        description: "78-year-old Carl Fredricksen travels to Paradise Falls in his house equipped with balloons, inadvertently taking a young stowaway.",
        imageUrl: "https://image.tmdb.org/t/p/w500/vpbaStTMt8qqXaEgnOR2EE4DNJk.jpg",
        trailerUrl: "https://www.youtube.com/embed/ORFWdXl_zJ4"
    },
    {
        title: "Finding Nemo",
        year: 2003,
        category: "animation",
        description: "After his son is captured in the Great Barrier Reef and taken to Sydney, a timid clownfish sets out on a journey to bring him home.",
        imageUrl: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg",
        trailerUrl: "https://www.youtube.com/embed/2zLkasScy7A"
    },
    {
        title: "The Incredibles",
        year: 2004,
        category: "animation",
        description: "A family of undercover superheroes, while trying to live the quiet suburban life, are forced into action to save the world.",
        imageUrl: "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg",
        trailerUrl: "https://www.youtube.com/embed/eZbzbC9285I"
    },
    {
        title: "WALL-E",
        year: 2008,
        category: "animation",
        description: "In the distant future, a small waste-collecting robot inadvertently embarks on a space journey that will ultimately decide the fate of mankind.",
        imageUrl: "https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg",
        trailerUrl: "https://www.youtube.com/embed/8-_9n5DtKOc"
    },
    {
        title: "Inside Out",
        year: 2015,
        category: "animation",
        description: "After young Riley is uprooted from her Midwest life and moved to San Francisco, her emotions - Joy, Fear, Anger, Disgust and Sadness - conflict on how best to navigate a new city.",
        imageUrl: "https://image.tmdb.org/t/p/w500/lRHE0vzf3oYJrhbsHXjIkF4TlD.jpg",
        trailerUrl: "https://www.youtube.com/embed/yRUAzGQ3nSY"
    },
    {
        title: "Shrek",
        year: 2001,
        category: "animation",
        description: "A mean lord exiles fairytale creatures to the swamp of a grumpy ogre, who must go on a quest and rescue a princess for the lord in order to get his land back.",
        imageUrl: "https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg",
        trailerUrl: "https://www.youtube.com/embed/CwXOrWvPBPk"
    },
    {
        title: "The Lion King",
        year: 1994,
        category: "animation",
        description: "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.",
        imageUrl: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
        trailerUrl: "https://www.youtube.com/embed/4sj1MT05lAA"
    }
];

let currentCategory = 'all';

/**
 * Creates a movie card element from movie data
 * @param {Object} movie - Movie object containing title, year, description, imageUrl, category, and trailerUrl
 * @returns {HTMLElement} - The created movie card element
 */
function createMovieCard(movie) {
    // Create the main card container
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.setAttribute('data-category', movie.category);
    card.addEventListener('click', () => openTrailer(movie));

    // Create image container
    const imageContainer = document.createElement('div');
    imageContainer.className = 'movie-image';
    
    // Create and configure image element
    const image = document.createElement('img');
    image.src = movie.imageUrl;
    image.alt = `${movie.title} poster`;
    image.loading = 'lazy';
    image.onerror = function() {
        // Fallback if image fails to load
        this.style.display = 'none';
        imageContainer.style.background = 'linear-gradient(135deg, #00d4ff 0%, #5a67d8 100%)';
        imageContainer.textContent = `${movie.title} (${movie.year})`;
        imageContainer.style.display = 'flex';
        imageContainer.style.alignItems = 'center';
        imageContainer.style.justifyContent = 'center';
        imageContainer.style.color = '#fff';
        imageContainer.style.fontSize = '1.2rem';
        imageContainer.style.fontWeight = '600';
    };
    
    imageContainer.appendChild(image);

    // Create info container
    const infoContainer = document.createElement('div');
    infoContainer.className = 'movie-info';

    // Create title element
    const title = document.createElement('h2');
    title.className = 'movie-title';
    title.textContent = movie.title;

    // Create year element
    const year = document.createElement('p');
    year.className = 'movie-year';
    year.textContent = movie.year;

    // Create description element
    const description = document.createElement('p');
    description.className = 'movie-description';
    description.textContent = movie.description;

    // Create category badge
    const category = document.createElement('span');
    category.className = 'movie-category';
    category.textContent = movie.category.toUpperCase();

    // Assemble the card structure
    infoContainer.appendChild(title);
    infoContainer.appendChild(year);
    infoContainer.appendChild(description);
    infoContainer.appendChild(category);

    card.appendChild(imageContainer);
    card.appendChild(infoContainer);

    return card;
}

/**
 * Renders movies based on the current category filter
 */
function renderMovies() {
    const container = document.getElementById('movie-container');
    
    // Clear any existing content
    container.innerHTML = '';

    // Filter movies by category
    const filteredMovies = currentCategory === 'all' 
        ? moviesData 
        : moviesData.filter(movie => movie.category === currentCategory);

    // Group movies by category if showing all
    if (currentCategory === 'all') {
        container.classList.remove('grid-layout');
        const categories = [...new Set(moviesData.map(movie => movie.category))];
        
        categories.forEach(category => {
            const categoryMovies = moviesData.filter(movie => movie.category === category);
            
            // Create category section
            const categorySection = document.createElement('div');
            categorySection.className = 'category-section';
            
            const categoryTitle = document.createElement('h2');
            categoryTitle.className = 'category-title';
            categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ');
            
            // Create horizontal slider container
            const categorySlider = document.createElement('div');
            categorySlider.className = 'category-slider';
            
            // Create and append cards for each movie in this category
            categoryMovies.forEach(movie => {
                const card = createMovieCard(movie);
                categorySlider.appendChild(card);
            });
            
            categorySection.appendChild(categoryTitle);
            categorySection.appendChild(categorySlider);
            container.appendChild(categorySection);
        });
    } else {
        container.classList.add('grid-layout');
        // Create and append cards for filtered movies
        filteredMovies.forEach(movie => {
            const card = createMovieCard(movie);
            container.appendChild(card);
        });
    }
    
    // Re-setup cursor effects for new elements
    setupCursorHoverEffects();
}

/**
 * Opens the trailer modal with the selected movie's trailer
 * @param {Object} movie - Movie object containing trailerUrl
 */
function openTrailer(movie) {
    const modal = document.getElementById('trailer-modal');
    const trailerContainer = document.getElementById('trailer-container');
    
    // Create iframe for YouTube trailer
    trailerContainer.innerHTML = `<iframe src="${movie.trailerUrl}?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

/**
 * Closes the trailer modal
 */
function closeTrailer() {
    const modal = document.getElementById('trailer-modal');
    const trailerContainer = document.getElementById('trailer-container');
    
    modal.style.display = 'none';
    trailerContainer.innerHTML = ''; // Clear iframe to stop video
    document.body.style.overflow = 'auto'; // Restore scrolling
}

/**
 * Handles category filter button clicks
 */
function setupCategoryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Update current category
            currentCategory = button.getAttribute('data-category');
            
            // Re-render movies
            renderMovies();
        });
    });
}

/**
 * Sets up modal close functionality
 */
function setupModal() {
    const modal = document.getElementById('trailer-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    // Close button click
    closeBtn.addEventListener('click', closeTrailer);
    
    // Click outside modal to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeTrailer();
        }
    });
    
    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeTrailer();
        }
    });
}

/**
 * Plays welcome message using text-to-speech
 */
function playWelcomeMessage() {
    // Check if browser supports speech synthesis
    if ('speechSynthesis' in window) {
        const welcomeText = "Welcome to CineVerse";
        const sloganText = "Your Ultimate Movie Universe. Discover Cinematic Magic";
        
        // Create first utterance for welcome message
        const welcomeUtterance = new SpeechSynthesisUtterance(welcomeText);
        welcomeUtterance.rate = 0.9;
        welcomeUtterance.pitch = 1.1;
        welcomeUtterance.volume = 0.8;
        
        // Create second utterance for slogan
        const sloganUtterance = new SpeechSynthesisUtterance(sloganText);
        sloganUtterance.rate = 0.85;
        sloganUtterance.pitch = 1.0;
        sloganUtterance.volume = 0.8;
        
        // Play welcome message first
        speechSynthesis.speak(welcomeUtterance);
        
        // Play slogan after welcome message completes
        welcomeUtterance.onend = () => {
            setTimeout(() => {
                speechSynthesis.speak(sloganUtterance);
            }, 300);
        };
    }
}

/**
 * Creates and plays background welcome sound
 */
function playWelcomeSound() {
    try {
        // Create audio context for generating sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a pleasant welcome tone sequence (musical notes)
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C (C major chord progression)
        
        frequencies.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = freq;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime + index * 0.15);
            gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + index * 0.15 + 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + index * 0.15 + 0.6);
            
            oscillator.start(audioContext.currentTime + index * 0.15);
            oscillator.stop(audioContext.currentTime + index * 0.15 + 0.6);
        });
        
        // Play text-to-speech after sound
        setTimeout(() => {
            playWelcomeMessage();
        }, 900);
    } catch (e) {
        // If audio fails (browser restrictions), just play text-to-speech
        playWelcomeMessage();
    }
}

/**
 * Sets up custom cursor effects
 */
function setupCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    
    if (!cursor || !cursorDot) return;
    
    let dotX = 0;
    let dotY = 0;
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        cursor.style.left = mouseX - 10 + 'px';
        cursor.style.top = mouseY - 10 + 'px';
        
        // Smooth following for dot
        requestAnimationFrame(() => {
            dotX += (mouseX - dotX) * 0.15;
            dotY += (mouseY - dotY) * 0.15;
            cursorDot.style.left = dotX - 3 + 'px';
            cursorDot.style.top = dotY - 3 + 'px';
        });
    });
    
    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorDot.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorDot.style.opacity = '1';
    });
    
    // Initial setup for existing elements
    setupCursorHoverEffects();
}

/**
 * Sets up hover effects for interactive elements
 */
function setupCursorHoverEffects() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    
    if (!cursor || !cursorDot) return;
    
    const interactiveElements = document.querySelectorAll('a, button, .movie-card, .filter-btn');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorDot.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorDot.classList.remove('hover');
        });
    });
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Setup custom cursor
    setupCustomCursor();
    
    // Play welcome sound and message
    playWelcomeSound();
    
    renderMovies();
    setupCategoryFilters();
    setupModal();
});
