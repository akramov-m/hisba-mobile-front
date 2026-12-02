import { Redirect } from 'expo-router'
import { HOME_PATH } from '~/constants/common/layout'

export default function Index() {
  return <Redirect href={HOME_PATH} />
}
