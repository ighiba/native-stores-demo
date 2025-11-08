import Foundation

@objc
public class TasksStore: NSObject {
  
  override init() {}

  @objc public static let shared = TasksStore()
  
  /// List of tasks
  public var tasks: [TaskModel.ID : TaskModel] = [:]
  
  /// Save a task from a dictionary into the store
  @objc
  public func saveTask(_ dictionary: NSDictionary) {
    guard let task = TaskModel(from: dictionary) else {
      NSLog("[Swift] Failed to create task from dictionary: \(dictionary)")
      return
    }

    tasks[task.id] = task
    
    NSLog("[Swift] Task has been saved with ID: \(task.id); title: \(task.title); isCompleted: \(task.isCompleted)")
  }
  
  /// Remove a task from the store
  @objc
  public func removeTask(withId id: String) {
    tasks[id] = nil
    NSLog("[Swift] Remove task with ID: \(id)")
  }
  
}
