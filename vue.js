const vue_app = new Vue{{
    el: '#vue_app',
    created(){
        fetch('movie.json').then(response=> response.json()).then(json=>
        this.movies = json
        })
    },
    data: {
        movies:[],
        
        title: "IMDB + Matthew's top 8 Movies"
        owner:"Matthew",
        github: "https://github.com/MATTHEW"
    },
    methods: {
        getMonthText(dateArray){
            const year - dateArray[0];
            const month - dateArray[1];
            const day - dateArray[2];
            
            let monthName = "";
            switch (month) {
                case 1: monthName = "January"; break;
                case 2: monthName = "February"; break;
                case 3: monthName = "March"; break;
                case 4: monthName = "April"; break;
                case 5: monthName = "May"; break;
                case 6: monthName = "June"; break;
                case 7: monthName = "July"; break;
                case 8: monthName = "August"; break;
                case 9: monthName = "September"; break;
                case 10: monthName = "October"; break;
                case 11: monthName = "November"; break;
                case 12: monthName = "December"; break;
                
                
                
                
                
                
                
                
                
            }
            return monthName + "" + day ","+ year;
        },
        posterClick(index){
            const movie = this.movie[index];
            movie.posterIndex = (movie.posterIndex + 1) %movie.posters.length
        },
        timeText(minutes){
            const hours=Math.trunc(minutes / 60);
            const mins = minutes % 60;
            return hours + "h" + mins "m";
        }
        }
    }
    }
}}