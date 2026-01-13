import { createSettingsStyles } from "@/assets/styles/settings.styles";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, Text, TouchableOpacity, View } from "react-native";

const DangerZone = () => {
 const { colors } = useTheme()
 const settingsStyles = createSettingsStyles(colors)
 const clearAllTodos = useMutation(api.todos.clearAllTodos)


 const handleResetApp = async () => {
  Alert.alert(
   'Reset App',
   "This will delete All your todos permanently. This action can't be undone",
   [
    { text: 'Cancel', style: 'cancel' },
    {
     text: 'Delete All', style: 'destructive',
     onPress: async () => {
      try {
       const result = await clearAllTodos()
       Alert.alert('App Reset',
        `Successfully deleted ${result.deletedCount} todo${result.deletedCount === 1 ? '' : 's'}. Your app has been reset`
       )
      } catch (error) {
       console.log('Err deleting all todos', error)
       Alert.alert('Err', 'Failed to reset the App')
      }
     }
    }
   ]
  )
 }

 return (
  <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
   <Text style={settingsStyles.sectionTitleDanger}>Danger Zone</Text>

   <TouchableOpacity style={[settingsStyles.actionButton, { borderWidth: 0.5, borderBottomWidth: 0.5, paddingHorizontal: 20, borderBottomColor: colors.danger, borderColor: colors.danger, borderRadius: 10, }]}
    onPress={handleResetApp}
    activeOpacity={0.7}
   >
    <View style={settingsStyles.actionLeft}>
     <LinearGradient colors={colors.gradients.dangar} style={settingsStyles.actionIcon}>
      <Ionicons name="trash" size={18} color={'#fff'} />
     </LinearGradient>
     <Text style={settingsStyles.actionTextDanger}>Reset App</Text>
    </View>
    <Ionicons name="chevron-forward" size={30} color={colors.danger} />
   </TouchableOpacity>
  </LinearGradient>
 )

}

export default DangerZone;