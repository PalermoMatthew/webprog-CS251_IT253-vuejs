<script setup>
const profile = {
  name: 'Matthew Andrei C. Palermo',
  school: 'Asia Pacific College',
  about:
    'I am Matthew Andrei C. Palermo and I am currently enrolled in Asia Pacific College as a Bachelor of Science in Information Technology. I enrolled as a BSIT student because one day I want to develop games in my free time and sell them, that way I\'m enjoying what I do while still earning income. I like building stuff which is why I like Lego and any Lego-adjacent builds like wooden puzzles. I like games that are mechanic-heavy (games that require logic and game knowledge) like Minesweeper, Minecraft, and Pokemon.',
  education: [
    'Science, Technology, Engineering, and Mathematics strand',
    'Bachelor of Science in Information Technology',
  ],
  achievements: [
    '2nd Place Reading Comprehension Competition',
    'DOST Scholarship',
  ],
  course: ['Bachelor of Science in Information Technology'],
  itExperience: ['Python', 'MySQL', 'OutSystems', 'Cisco Packet Tracer'],
  hobbies: [
    { label: 'Calisthenics' },
    { label: 'Jogging' },
    { label: 'Lego' },
    { label: 'Minesweeper' },
    { label: 'Minecraft' },
    {
      label: 'Pokemon',
      subItems: ['Emerald', 'Ruby', 'FireRed', 'Unbound', 'Gaia', 'Radical Red'],
    },
  ],
  goals: [
    'Become a Software Developer',
    'Become an indie Game Developer',
    'Have a 6-digit salary',
    'Have a fit and aesthetic body',
  ],
  gallery: [
    { src: '/Minecraft.jpg', alt: 'Picture of Minecraft' },
    { src: '/Pokemon.jpg', alt: 'Picture of Pokemon' },
    { src: '/Wooden Puzzle.jpg', alt: 'Picture of Wooden Puzzle' },
    { src: '/Sana.jpg', alt: 'Picture of Sana Minatozaki' },
    { src: '/Dagoat.jpg', alt: 'Picture of Matthew Palermo' },
  ],
}
</script>

<template>
  <div class="container main-container py-4">
    <h1 class="mb-4">Personal Profile Web Page</h1>

    <!-- About Me -->
    <div class="row mb-4">
      <div class="col-12">
        <div class="topic">
          <h2>About Me</h2>
        </div>
        <div class="description">
          <p>{{ profile.about }}</p>
        </div>
      </div>
    </div>

    <!-- Education & Achievements -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-md-6">
        <div class="topic">
          <h2>Education</h2>
        </div>
        <div class="description">
          <ul>
            <li v-for="item in profile.education" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <div class="topic">
          <h2>Achievements</h2>
        </div>
        <div class="description">
          <ul>
            <li v-for="item in profile.achievements" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Course & IT Experience -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-md-6">
        <div class="topic">
          <h2>Course</h2>
        </div>
        <div class="description">
          <ul>
            <li v-for="item in profile.course" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <div class="topic">
          <h2>IT Experience</h2>
        </div>
        <div class="description">
          <ul>
            <li v-for="item in profile.itExperience" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Hobbies & Goals -->
    <div class="row g-4 mb-4">
      <div class="col-12 col-md-6">
        <div class="topic">
          <h2>Hobbies &amp; Interest</h2>
        </div>
        <div class="description">
          <ul>
            <li v-for="hobby in profile.hobbies" :key="hobby.label">
              {{ hobby.label }}
              <ul v-if="hobby.subItems">
                <li v-for="sub in hobby.subItems" :key="sub">{{ sub }}</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <div class="topic">
          <h2>Goals in Life/Dream</h2>
        </div>
        <div class="description">
          <ul>
            <li v-for="goal in profile.goals" :key="goal">{{ goal }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Picture Gallery -->
    <div class="row">
      <div class="col-12">
        <div class="topic">
          <h2>Picture Gallery</h2>
        </div>
        <div class="gallery row g-3">
          <div
            v-for="photo in profile.gallery"
            :key="photo.src"
            class="gallery-item col-6 col-md-4"
          >
            <img :src="photo.src" :alt="photo.alt" class="img-fluid rounded" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.topic h2 {
  margin-bottom: 0.5rem;
}

.topic {
    background-color: rgb(84, 84, 236);
}

.description {
    background-color: antiquewhite;
}

h2 {
    font-size: 20px;
    font-weight: bold;
}

p {
    font-size: 15px;
}
</style>