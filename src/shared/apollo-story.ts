import template from '../../examples/apollo-story/Story.mdx?raw';
import photo from '../../examples/apollo-11/aldrin.jpg?url';
import audio from '../../examples/apollo-11/first-step.mp3?url';
import video from '../../examples/apollo-11/first-step.mp4?url';
import poster from '../../examples/apollo-11/first-step-poster.jpg?url';
export const storySource=template.replaceAll('../apollo-11/aldrin.jpg',photo).replaceAll('../apollo-11/first-step.mp3',audio).replaceAll('../apollo-11/first-step.mp4',video).replaceAll('../apollo-11/first-step-poster.jpg',poster);
export {photo};
