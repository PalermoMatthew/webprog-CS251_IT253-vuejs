const { createApp } = Vue;

createApp({
    data() {
        return {
            selectedImage: null
        }
    },

    methods: {
        openImage(image) {
            this.selectedImage = image;
        },

        closeImage() {
            this.selectedImage = null;
        }
    }

}).mount("#app");
