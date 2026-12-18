<template>
   <div class="personal-profile">
    <!-- Appbar Section -->
    <div class="grid-header">
      <div class="header-main">
        <h1>Personal Profile</h1>
      </div>

      <div class="header-item">
        <a href="#introduction">
          <h1>Introduction</h1>
        </a>
      </div>

      <div class="header-item">
        <a href="#skills">
          <h1>Skills</h1>
        </a>
      </div>

      <div class="header-item">
        <a href="#likes">
          <h1>Likes</h1>
        </a>
      </div>

      <div class="header-item">
        <a href="#gallery">
          <h1>Gallery</h1>
        </a>
      </div>
    </div>

    <!-- Introduction Section -->

    
      <div class="grid-introduction" id="introduction">
        <div class="box box-1">
          <div class="box-header-introduction">
            <h2>About Me</h2>
          </div>
          <div class="box-content">
            <img
              class="profile-img"
              src="images/matthew.jpg"
              alt="Picture of Matthew"
              @click="openImage('images/matthew.jpg')"
            />
            <p>
              I am Matthew Andrei C. Palermo and I am currently enrolled in Asia
              Pacific College as a Bachelor of Science in Information
              Technology. I enrolled as a BSIT student because one day I want to
              be a full-stack developer and know how to build an
              application/website while also developing games in my free time
              and sell them, that way I'm enjoying what I do while still earning
              income. I like building stuff which is why I like Lego and any
              lego adjacent builds like wooden puzzle. I like games that are
              mechanic heavy (Games that require logic and game knowledge) like
              Minesweeper, Minecraft, and Pokemon.
            </p>
          </div>
        </div>
        <div class="box">
          <div class="box-header-introduction">
            <h2>Education</h2>
          </div>
          <div class="box-content">
            <ul>
              <li>Science, Technology, Engineering, and Mathematic strand</li>
              <li>Bachelor of Science in Information Technology</li>
            </ul>
          </div>
        </div>
        <div class="box">
          <div class="box-header-introduction">
            <h2>Course</h2>
          </div>
          <div class="box-content">
            <ul>
              <li>Bachelor of Science in Information Technology</li>
            </ul>
          </div>
        </div>
        <div class="box box-1">
          <div class="box-header-introduction">
            <h2>Sana Minatozaki 😍😍😍</h2>
          </div>
          <div class="box-content-gallery">
            <p class="bias">My Ultimate Bias</p>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/sana1.jpg"
                alt="Picture of Sana"
                @click="openImage('images/sana1.jpg')"
              />
            </div>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/sana2.jpg"
                alt="Picture of Sana"
                @click="openImage('images/sana2.jpg')"
              />
            </div>
            <p class="bias">So Cute!!! 🥰🥰🥰</p>
          </div>
        </div>
      </div>
      <!--  Skills Section Divider -->
      <div class="divider" id="skills">
        <div>
          <p class="appbar-item">S</p>
        </div>
        <div>
          <p class="appbar-item">K</p>
        </div>
        <div>
          <p class="appbar-item">I</p>
        </div>
        <div>
          <p class="appbar-item">L</p>
        </div>
        <div>
          <p class="appbar-item">L</p>
        </div>
        <div>
          <p class="appbar-item">S</p>
        </div>
      </div>
      <!--  Skills Section  -->
      <div class="grid-skills">
        <div class="box">
          <div class="box-header-skills">
            <h2>Achievements</h2>
          </div>
          <div class="box-content">
            <ul>
              <li>2nd Place Reading Comprehension Competition</li>
              <li>Graduated with High Honors in SHS</li>
              <li>DOST Scholarship</li>
              <li>
                Defeated the Ender Dragon multiple times (Different Servers)
              </li>
              <li>Did a 10km jog without getting tired</li>
              <li>Beat the Buffet</li>
              <li>Survive College</li>
              <li>Stayed alive for 19 years</li>
            </ul>
          </div>
        </div>
        <div class="box">
          <div class="box-header-skills">
            <h2>IT Experience</h2>
          </div>
          <div class="box-content">
            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>Vue.js</li>
              <li>Python</li>
              <li>MySQL</li>
              <li>Flutter</li>
              <li>OutSystems</li>
              <li>Cisco Packet Tracer</li>
            </ul>
          </div>
        </div>
      </div>
      <!--  Likes Section Divider-->
      <div class="divider" id="likes">
        <div>
          <p class="appbar-item">L</p>
        </div>
        <div>
          <p class="appbar-item">I</p>
        </div>
        <div>
          <p class="appbar-item">K</p>
        </div>
        <div>
          <p class="appbar-item">E</p>
        </div>
        <div>
          <p class="appbar-item">S</p>
        </div>
      </div>
      <!--  Likes Section -->
      <div class="grid-likes">
        <div class="box">
          <div class="box-header-likes">
            <h2>Hobbies & Interest</h2>
          </div>
          <div class="box-content">
            <p class="interest">Calisthenics and Jogging</p>
            <p>
              I like to stay as fit as possible and I think the combination of
              these two brings strength and cardio while making it enjoyable and
              less time-consuming.
            </p>
            <p class="interest">Lego</p>
            <p>
              I really like the concept of lego since you just follow the
              instructions and suddenly you built something amazing, its also
              very therapeutic!
            </p>
            <p class="interest">Minesweeper</p>
            <p>
              Minesweeper is a really simple game but it somehow scratches my
              brain in a good way, it also exercises my brain since it requires
              me to think logically about the bomb placements.
            </p>
            <p class="interest">Minecraft</p>
            <p>
              In my opinion one of the best games out there, its almost a
              complete game, you can express your creativity using builds,
              create complex machines using redstone, roleplay with friends, and
              pvp is also fairly good.
            </p>
            <p class="interest">Pokemon</p>
            <p>
              I really like the technical side of pokemon since you can win even
              with "weak" pokemon if you know how to use them properly, the
              designs are also really good! Here is a list of games I have
              played:
            </p>
            <ul>
              <li>Emerald</li>
              <li>Ruby</li>
              <li>FireRed</li>
              <li>Unbound</li>
              <li>Gaia</li>
              <li>Radical Red</li>
            </ul>
          </div>
        </div>
        <div class="box">
          <div class="box-header-likes">
            <h2>Goals in Life/Dream</h2>
          </div>
          <div class="box-content">
            <p class="interest">Become a Full-Stack Developer</p>
            <p>
              This is my main career path, I really like the idea of me
              mastering every part of what a software needs, from making the
              website look nice to creating the logic that makes the website
              functional, I want them all!
            </p>
            <p class="interest">Become an Indie Game Developer</p>
            <p>
              This is what I want to be but I'm only doing it to do side
              projects, I like to create games that I'm passionate about and
              share it to the world.
            </p>
            <p class="interest">Have a 6-digit salary</p>
            <p>
              This is the ultimate goal, if I achieve this, I'm basically set
              for life, I can focus on doing what I want instead of being a
              corporate slave my entire life, I can also pay back my parents for
              taking good care of me and paying for my studies.
            </p>
            <p class="interest">Have a Fit and Aesthetic Body</p>
            <p>
              Its also really important to take good care of the body, and
              having an aesthetic one would make me feel better and confident,
              its also healthy!
            </p>
          </div>
        </div>
        <!-- Wooden Puzzle Section -->
        <div class="box box-1">
          <div class="box-header-likes">
            <h2>Wooden Puzzle</h2>
          </div>
          <div class="box-content-img">
            <div class="image-item">
              <img
                class="likes-img"
                src="images/Wooden-Puzzle.jpg"
                alt="Wooden Puzzle of a Flying Ship"
                @click="openImage('images/Wooden-Puzzle.jpg')"
              />
              <p>Flying Ship</p>
            </div>
          </div>
        </div>
        <!-- Minecraft Section -->
        <div class="box box-1">
          <div class="box-header-likes">
            <h2>Minecraft</h2>
          </div>
          <div class="box-content-img">
            <div class="image-item">
              <img
                class="likes-img"
                src="images/minecraft1.jpg"
                alt="Ender Dragon"
                @click="openImage('images/minecraft1.jpg')"
              />
              <p>Ender Dragon</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/minecraft2.jpg"
                alt="Starter House"
                @click="openImage('images/minecraft2.jpg')"
              />
              <p>Starter House</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/minecraft3.jpg"
                alt="End Portal"
                @click="openImage('images/minecraft3.jpg')"
              />
              <p>End Portal</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/minecraft4.jpg"
                alt="Sitting inside house"
                @click="openImage('images/minecraft4.jpg')"
              />
              <p>Chilling</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/minecraft5.jpg"
                alt="Barn"
                @click="openImage('images/minecraft5.jpg')"
              />
              <p>Barn</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/minecraft6.jpg"
                alt="Cute Parrot and Snail"
                @click="openImage('images/minecraft6.jpg')"
              />
              <p>Parrot and Snail</p>
            </div>
          </div>
        </div>
        <!-- Pokemon Section -->
        <div class="box box-1">
          <div class="box-header-likes">
            <h2>Pokemon</h2>
          </div>
          <div class="box-content-img">
            <div class="image-item">
              <img
                class="likes-img"
                src="images/pokemon1.jpg"
                alt="Pokemon Emerald Team"
                @click="openImage('images/pokemon1.jpg')"
              />
              <p>Emerald Team</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/pokemon2.jpg"
                alt="Pokemon Ruby Team"
                @click="openImage('images/pokemon2.jpg')"
              />
              <p>Ruby Team</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/pokemon3.jpg"
                alt="Pokemon Unbound Team"
                @click="openImage('images/pokemon3.jpg')"
              />
              <p>Unbound Team</p>
            </div>
            <div class="image-item">
              <img
                class="likes-img"
                src="images/pokemon4.jpg"
                alt="Pokemon Gaia Team"
                @click="openImage('images/pokemon4.jpg')"
              />
              <p>Gaia Team</p>
            </div>
          </div>
        </div>
      </div>

      <!--  Gallery Section Divider -->

      <div class="divider" id="gallery">
        <div>
          <p class="appbar-item">G</p>
        </div>
        <div>
          <p class="appbar-item">A</p>
        </div>
        <div>
          <p class="appbar-item">L</p>
        </div>
        <div>
          <p class="appbar-item">L</p>
        </div>
        <div>
          <p class="appbar-item">E</p>
        </div>
        <div>
          <p class="appbar-item">R</p>
        </div>
        <div>
          <p class="appbar-item">Y</p>
        </div>
      </div>
      <!--  Gallery Section -->
      <div class="grid-gallery">
        <div class="box">
          <div class="box-header-gallery">
            <h2>Description</h2>
          </div>
          <div class="box-content-gallery">
            <div class="box-content-bordered box-1">
              <h3>Monologue</h3>
              <p>
                I'm not that good of a photographer, but I do like taking
                pictures of scenes that I find beautiful. Whenever I feel that
                an image I took is beautiful, I connect it to a feeling or a
                memory that I have making it more meaningful.
              </p>
              <p>
                In case you are wondering my thought process behind the titles
                of the images, here is a brief explanation of each one. Feel
                free to skip this part if you want to just look at the images!
              </p>
            </div>
            <div class="box-content-bordered">
              <a href="#peace">
                <h3>Melancholic Peace</h3>
              </a>
              <p>
                This image represents a moment in my life where I felt
                overwhelmed by my problems, but when I looked at the sky, I felt
                a sense of peace knowing that I'm not the only one going through
                hardships but that there are people out there who are also
                struggling like me.
              </p>
            </div>
            <div class="box-content-bordered">
              <a href="#nostalgia">
                <h3>Nostalgia</h3>
              </a>
              <p>
                This image represents moments in the past that I hold dearly, me
                and my friends would always walk that road together, but now we
                had different roads to take to pursue our dreams, which is sad
                but it will all be worth it in the end!
              </p>
            </div>
            <div class="box-content-bordered">
              <a href="#sonder">
                <h3>Sonder</h3>
              </a>
              <p>
                This image is a representation that the world still moves
                without you, every random person you see has the same complex
                life as you, some feel happy because its a special day for them,
                some are there to unwind after a stressful week, some are there
                sad because they lost someone, we don't know what those random
                people are feeling right now so its best not to judge a random
                person thats just going about their day.
              </p>
            </div>
            <div class="box-content-bordered">
              <a href="#wist">
                <h3>Wistfulness</h3>
              </a>
              <p>
                This image is a moment I will probably never experience again,
                but I'm glad that I did which is all that matters.
              </p>
            </div>
            <div class="box-content-bordered">
              <a href="#yearn">
                <h3>Yearning</h3>
              </a>
              <p>
                This image is what I think is the best representation for
                yearning, at least this is how I see it. The "island" at the
                other side is the feeling of someone so close yet so out of
                reach paired with the rather gloomy sunset which represents the
                sadness that comes with yearning.
              </p>
            </div>
            <div class="box-content-bordered">
              <a href="#admire">
                <h3>Admiration</h3>
              </a>
              <p>
                The multiple flowers represent that there are thousands of
                beautiful people out there, but theres this one flower that
                stands out among the rest, and like the flower, its best not to
                pluck it and just admire from afar.
              </p>
            </div>
          </div>
        </div>
        <div class="box" id="peace">
          <div class="box-header-gallery">
            <h2>Melancholic Peace</h2>
          </div>
          <div class="box-content-gallery">
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery1.jpg"
                alt="Sky"
                @click="openImage('images/scenery1.jpg')"
              />
            </div>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery2.jpg"
                alt="Sky"
                @click="openImage('images/scenery2.jpg')"
              />
            </div>
          </div>
        </div>
        <div class="box" id="nostalgia">
          <div class="box-header-gallery">
            <h2>Nostalgia</h2>
          </div>
          <div class="box-content-gallery">
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery6.jpg"
                alt="Road"
                @click="openImage('images/scenery6.jpg')"
              />
            </div>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery7.jpg"
                alt="Road"
                @click="openImage('images/scenery7.jpg')"
              />
            </div>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery8.jpg"
                alt="Road"
                @click="openImage('images/scenery8.jpg')"
              />
            </div>
          </div>
        </div>
        <div class="box" id="sonder">
          <div class="box-header-gallery">
            <h2>Sonder</h2>
          </div>
          <div class="box-content-gallery">
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery3.jpg"
                alt="Building"
                @click="openImage('images/scenery3.jpg')"
              />
            </div>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery4.jpg"
                alt="Moa"
                @click="openImage('images/scenery4.jpg')"
              />
            </div>
          </div>
        </div>
        <div class="box" id="wist">
          <div class="box-header-gallery">
            <h2>Wistfulness</h2>
          </div>
          <div class="box-content-gallery">
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery9.jpg"
                alt="Sunset"
                @click="openImage('images/scenery9.jpg')"
              />
            </div>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery10.jpg"
                alt="Mountain"
                @click="openImage('images/scenery10.jpg')"
              />
            </div>
          </div>
        </div>
        <div class="box" id="yearn">
          <div class="box-header-gallery">
            <h2>Yearning</h2>
          </div>
          <div class="box-content-img">
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery5.jpg"
                alt="Goodbye"
                @click="openImage('images/scenery5.jpg')"
              />
            </div>
          </div>
        </div>
        <div class="box" id="admire">
          <div class="box-header-gallery">
            <h2>Admiration</h2>
          </div>
          <div class="box-content-img">
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery11.jpg"
                alt="Road with Flowers"
                @click="openImage('images/scenery11.jpg')"
              />
            </div>
            <div class="image-item">
              <img
                class="gallery-img"
                src="images/scenery12.jpg"
                alt="Flowers"
                @click="openImage('images/scenery12.jpg')"
              />
            </div>
          </div>
        </div>
      </div>

      <div v-if="selectedImage" class="overlay" @click="closeImage">
        <img :src="selectedImage" class="preview-img" @click.stop />

        <button @click="closeImage">Close</button>
      </div>
    
</div>
</template>

<script>
export default {
    data() {
        return {
            selectedImage: null,
            lastScrollY: 0
        }
    },

    methods: {
        openImage(image) {
            this.selectedImage = image;
        },

        closeImage() {
            this.selectedImage = null;
        },

        handleScroll() {
            const header = document.querySelector(".grid-header");

            if (!header) return;

            const currentScrollY = window.scrollY;

            if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
                header.classList.add("hide");
            } else {
                header.classList.remove("hide");
            }

            this.lastScrollY = currentScrollY;
        },

        hideHeader() {
            const header = document.querySelector(".grid-header");

            if (header) {
                header.classList.add("hide");
            }
        }
    },

    mounted() {
        this.lastScrollY = window.scrollY;

        window.addEventListener("scroll", this.handleScroll);
    },

    beforeUnmount() {
        window.removeEventListener("scroll", this.handleScroll);
    }
}
</script>