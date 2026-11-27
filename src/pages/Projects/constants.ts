import tillDoc from '../../assets/tilldoc.png'
import appIcon from '../../assets/appIcon.png'
import radioKiller from '../../assets/radiokiller.png'
import jsIcon from '../../assets/icons8-javascript-240.png'

export interface ProjectLink {
  name: string,
  link: string
}

export interface Project {
  logo: string,
  name: string,
  tag: string,
  desc: string,
  roundIcon?: boolean,
  links: ProjectLink[]
}

export const projects: Project[] = [{
  logo: tillDoc,
  name: 'till.Doc',
  tag: 'iOS app',
  desc: 'Snap a photo of any document. AI reads the expiry date and reminds you before it runs out.',
  links: [
    {
      name: 'Website',
      link: 'https://tilldoc.app'
    },
    {
      name: 'App Store',
      link: 'https://apps.apple.com/us/app/till-doc/id6777977220'
    }
  ]
},
{
  logo: appIcon,
  name: 'TrainerBook',
  tag: 'iOS · Android',
  desc: 'Gym trainers and music teachers can track payments from their students.',
  links: [
    {
      name: 'Play Store',
      link: 'https://play.google.com/store/apps/details?id=com.vilvan.subtracker.release&hl=en-IN'
    },
    {
      name: 'App Store',
      link: 'https://apps.apple.com/in/app/trainerbook/id6458190952'
    },
    {
      name: 'Dribbble',
      link: 'https://dribbble.com/shots/21563121-TrainerBook-app'
    }
  ]
},
{
  logo: radioKiller,
  roundIcon: true,
  name: 'RadioKiller',
  tag: 'Android · Web',
  desc: 'Stream free radio from multiple stations. Available on Android Auto too.',
  links: [
    {
      name: 'Play Store',
      link: 'https://play.google.com/store/apps/details?id=com.vilvan.android.radiokiller'
    },
    {
      name: 'Website',
      link: 'https://ajithkumarvm.github.io/ReactRadioKiller/'
    },
    {
      name: 'GitHub',
      link: 'https://github.com/AjithKumarvm/ReactRadioKiller'
    }
  ]
},
{
  logo: jsIcon,
  name: 'Mundu React Carousel',
  tag: 'npm package',
  desc: 'A carousel with no dependencies, for fast-loading websites. 12K+ downloads.',
  links: [
    {
      name: 'npm',
      link: 'https://www.npmjs.com/package/mundu-react-carousel'
    },
    {
      name: 'Website',
      link: 'https://ajithkumarvm.github.io/mundu-react-carousel/'
    },
    {
      name: 'GitHub',
      link: 'https://github.com/AjithKumarvm/mundu-react-carousel'
    }
  ]
}]
