import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";


export const createHomeStyles = (colors: ColorScheme) => {
 const styles = StyleSheet.create({
  container: {
   flex: 1,
  },
  safeArea: {
   // flex: 1,
   // gap: 5,
  },
  loadingContainer: {
   flex: 1,
   alignItems: 'center',
   justifyContent: 'center',
  },
  loadingText: {
   marginTop: 20,
   fontSize: 18,
   fontWeight: '500',
   color: colors.text
  },
  header: {
   paddingHorizontal: 26,
   paddingVertical: 22,
   // marginHorizontal: 5,
   // borderWidth: 0.2,
   // borderRadius: 10,
  },
  titleContainer: {
   flexDirection: 'row',
   alignItems: 'center',
   marginBottom: 20,
  },
  iconContainer: {
   width: 56,
   height: 56,
   borderRadius: 10,
   alignItems: 'center',
   justifyContent: 'center',
   marginRight: 16
  },
  titleTextContainer: {
   flex: 1
  },
  title: {
   fontSize: 32,
   fontWeight: '700',
   letterSpacing: -1,
   // marginBottom: 0,
   color: colors.text
  },
  subTitle: {
   fontSize: 15,
   fontWeight: '500',
   paddingLeft: 5,
   color: colors.textMuted
  },
  progressBarContainer: {
   flexDirection: 'row',
   // marginTop: 0,
   alignItems: 'baseline',
   gap: 10,
   paddingHorizontal: 10
  },
  progressBar: {
   flex: 1,
   height: 15,
   borderWidth: 0.2,
   borderColor: colors.success,
   // overflow: 'hidden',
   borderRadius: 6,
   backgroundColor: colors.border,
  },
  progressFill: {
   height: '100%',
   backgroundColor: colors.success,
   borderWidth: 0.2,
   borderRadius: 6,
  },
  progressText: {
   fontSize: 15,
   fontWeight: '600',
   // minWidth: 40,
   // textAlign: 'right',
   color: colors.success
  },
  inputSection: {
   paddingHorizontal: 28,
   paddingVertical: 10,
   // borderWidth: 0.2,
   // borderRadius: 10,
   // marginHorizontal: 5,
  },
  inputWrapper: {
   flexDirection: 'row',
   // alignItems: 'flex-end',
   gap: 10
  },
  input: {
   flex: 1,
   borderWidth: 1,
   borderRadius: 15,
   paddingHorizontal: 10,
   // paddingVertical: 10,
   fontSize: 14,
   maxHeight: 100,
   // fontWeight: '400',
   backgroundColor: colors.backgrounds.input,
   borderColor: colors.border,
   color: colors.text,
  },
  inputFocused: {
   borderColor: colors.primary,
  },
  addButton: {
   width: 55,
   height: 55,
   borderRadius: 28,
   alignItems: 'center',
   justifyContent: 'center',
  },
  addButtonDisabled: {
   opacity: 0.5,
  },
  todoListContent: {
   paddingHorizontal: 30,
   paddingTop: 10,
   paddingBottom: 50,
  },
  emptyListContainer: {
   flexGrow: 1,
   justifyContent: 'center',
  },
  todoItemWrapper: {
   borderRadius: 15,
   overflow: 'hidden',
   marginVertical: 6,
  },
  todoItem: {
   flexDirection: 'row',
   alignItems: 'flex-start',
   padding: 20,
   shadowColor: '#000',
   shadowOffset: {
    width: 0,
    height: 0,
   },
   shadowOpacity: 0.1,
   shadowRadius: 8,
   elevation: 8,
  },
  checkbox: {
   marginRight: 16,
   marginTop: 2,
   borderRadius: 20,
  },
  checkBoxInner: {
   width: 35,
   height: 35,
   borderRadius: 20,
   borderWidth: 1,
   justifyContent: 'center',
   alignItems: 'center',

  },
  todoTextContainer: {
   flex: 1
  },
  todoText: {
   fontSize: 16,
   lineHeight: 24,
   fontWeight: '500',
   marginBottom: 16,
   color: colors.text,
  },
  todoActions: {
   flexDirection: 'row',
   gap: 20,
   justifyContent: 'center',
  },
  actionButton: {
   width: 40,
   height: 40,
   borderRadius: 20,
   justifyContent: 'center',
   alignItems: 'center'
  },
  editContainer: {
   flex: 1,
  },
  editInput: {
   borderWidth: 0.5,
   borderRadius: 12,
   paddingHorizontal: 12,
   // paddingVertical: 5,
   // fontSize: 14,
   // fontWeight: '400',
   marginBottom: 16,
   backgroundColor: colors.backgrounds.editInput,
   borderColor: colors.primary,
   color: colors.text
  },
  editButtons: {
   flexDirection: 'row',
   gap: 12
  },
  editButton: {
   flexDirection: 'row',
   alignItems: 'center',
   gap: 5,
   paddingLeft: 4,
   paddingRight: 12,
   paddingVertical: 10,
   borderRadius: 12
  },
  editButtonText: {
   color: '#fff',
   fontSize: 14,
   fontWeight: '500'
  },
  emptyContainer: {
   justifyContent: 'center',
   alignItems: 'center',
   marginTop: 60
  },
  emptyIconContainer: {
   width: 120,
   height: 120,
   borderRadius: 60,
   alignItems: 'center',
   justifyContent: 'center',
   marginBottom: 24
  },
  emptyText: {
   fontSize: 20,
   fontWeight: '700',
   marginBottom: 8,
   color: colors.text
  },
  emptySubtext: {
   fontSize: 14,
   textAlign: 'center',
   paddingHorizontal: 25,
   lineHeight: 20,
   color: colors.textMuted
  }
 })

 return styles
}
