#import "TasksStore.h"

#import "NativeAppModule.h"
#import "NativeStoresDemo-Swift.h"

namespace JS::NativeNativeStoresDemo {
  struct Task;
}

void SaveTask(const JS::NativeNativeStoresDemo::Task &task) {
  NSString *taskId = task.id_();
  NSString *taskTitle = task.title();
  BOOL taskIsCompleted = task.isCompleted();
  double taskCreatedAt = task.createdAt();

  dispatch_async(dispatch_get_main_queue(), ^{
    NSDictionary *taskDict = @{
      @"id": taskId,
      @"title": taskTitle,
      @"isCompleted": @(taskIsCompleted),
      @"createdAt": @(taskCreatedAt)
    };

    [[TasksStore shared] saveTask:taskDict];
  });
}

void RemoveTask(NSString *taskId) {
 dispatch_async(dispatch_get_main_queue(), ^{
   [[TasksStore shared] removeTaskWithId:taskId];
 });
}
