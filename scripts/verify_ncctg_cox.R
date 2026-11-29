# Independent external reference; requires R survival and the pinned public CSV.
args <- commandArgs(trailingOnly=TRUE)
stopifnot(length(args)==1)
library(survival)
x <- read.csv(args[1])
x <- subset(x, !is.na(ph.ecog) & !is.na(age) & !is.na(sex))
x$event <- x$status == 2
x$ecog <- as.integer(x$ph.ecog >= 2)
x$age10 <- (x$age-60)/10
x$female <- x$sex-1
stopifnot(nrow(x)==227, sum(x$event)==164)
for (f in list(Surv(time,event)~ecog,Surv(time,event)~ecog+age10,Surv(time,event)~ecog+female,Surv(time,event)~ecog+age10+female)) {
 fit <- coxph(f,data=x,ties="breslow")
 print(summary(fit))
 print(AIC(fit))
 print(cox.zph(fit))
}
