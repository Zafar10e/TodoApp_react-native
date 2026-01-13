import { createSettingsStyles } from '@/assets/styles/settings.styles';
import useTheme, { ColorScheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

const Preferences = () => {
 const [isAutoSync, setIsAutoSync] = useState(true)
 const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true)
 const { isDarkMode, toggleDarkMode, colors } = useTheme()
 const settingsStyles = createSettingsStyles(colors)

 const sts = setStls(colors)

 return (
  <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
   <Text style={settingsStyles.sectionTitle}>Preferences</Text>

   {/* Dark Mode */}
   <View style={settingsStyles.settingItem}>
    <View style={settingsStyles.settingLeft}>
     <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
      <Ionicons name='moon' size={20} color='#fff' />
     </LinearGradient>
     <Text style={settingsStyles.settingText}>Dark Mode</Text>
    </View>
    <Switch
     value={isDarkMode}
     onValueChange={toggleDarkMode}
     thumbColor={'#fff'}
     trackColor={{ true: colors.primary }}
    />
   </View>

   {/* Notification */}
   <View style={settingsStyles.settingItem}>
    <View style={settingsStyles.settingLeft}>
     <LinearGradient colors={colors.gradients.warning} style={settingsStyles.settingIcon}>
      <Ionicons name='notifications' size={20} color='#fff' />
     </LinearGradient>
     <Text style={settingsStyles.settingText}>Notifications</Text>
    </View>
    <Switch
     value={isNotificationsEnabled}
     onValueChange={() => setIsNotificationsEnabled(!isNotificationsEnabled)}
     thumbColor={'#fff'}
     trackColor={{ true: colors.warning }}
    />
   </View>

   {/* Auto Sync */}
   <View style={sts.stItm}>
    <View style={sts.leftSide}>
     <LinearGradient colors={colors.gradients.success} style={sts.stIcon}>
      <Ionicons name='notifications' size={18} color='#fff' />
     </LinearGradient>
     <Text style={sts.txtStl}>Auto Sync</Text>
    </View>
    <Switch
     value={isAutoSync}
     onValueChange={() => setIsAutoSync(!isAutoSync)}
     thumbColor={'#fff'}
     trackColor={{ true: colors.success }}
    />
   </View>

  </LinearGradient>
 )
}

export default Preferences;



const setStls = (colrs: ColorScheme) => {
 const styles = StyleSheet.create({
  stItm: {
   flexDirection: 'row',
   alignItems: 'center',
   justifyContent: 'space-between',
   paddingVertical: 16,
   borderBottomWidth: 1,
   borderBlockColor: colrs.textMuted
  },
  leftSide: {
   flex: 1,
   flexDirection: 'row',
   alignItems: 'center',
  },
  stIcon: {
   width: 40,
   height: 40,
   borderRadius: 8,
   alignItems: 'center',
   justifyContent: 'center',
   marginRight: 16,
  },
  txtStl: {
   color: colrs.text,
   fontSize: 15,
   fontWeight: '500',
  }
 })
 return styles
}

