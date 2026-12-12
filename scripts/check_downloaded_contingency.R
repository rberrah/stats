# Execute the exact browser-downloaded R file in a fresh environment.
# Instrument printing only; the original R expressions perform all calculations.
args <- commandArgs(trailingOnly=TRUE)
stopifnot(length(args)==1L)
emit <- function(key, value) {
  stopifnot(length(value)==1L)
  cat("RESULT", key, if(is.na(value)) "NA" else sprintf("%.17g", value), sep="\t")
  cat("\n")
}
env <- new.env(parent=globalenv())
env$print <- function(x, ...) {
  if(is.matrix(x)) {
    for(i in seq_len(nrow(x))) {
      emit(paste0(rownames(x)[i], ".lo"), x[i,1])
      emit(paste0(rownames(x)[i], ".hi"), x[i,2])
    }
  } else stop("unexpected print output")
  invisible(x)
}
tests <- 0L
for(expr in parse(file=args[1])) {
  x <- withVisible(eval(expr, envir=env))$value
  if(inherits(x,"htest")) {
    tests <- tests+1L
    emit("p",x$p.value)
    if(grepl("Fisher",x$method,fixed=TRUE)) {
      # Independent log-scale check of the conditional two-sided probability;
      # R fisher.test itself may underflow. Match its relative tie tolerance.
      m <- env$m
      k <- seq.int(max(0,sum(m[1,])-sum(m[,2])),min(sum(m[1,]),sum(m[,1])))
      lp <- dhyper(k,sum(m[,1]),sum(m[,2]),sum(m[1,]),log=TRUE)
      observed <- dhyper(m[1,1],sum(m[,1]),sum(m[,2]),sum(m[1,]),log=TRUE)
      selected <- lp[lp <= observed+log1p(1e-7)]
      emit("log_p_fisher",min(0,max(selected)+log(sum(exp(selected-max(selected))))))
    }
  }
  if(is.numeric(x) && identical(names(x),c("risk1","risk2","RD","RR","OR"))) {
    for(key in names(x)) emit(key,x[[key]])
  }
}
stopifnot(tests==1L)
for(key in c("group1_event","group1_nonevent","group2_event","group2_nonevent")) {
  i <- match(key,c("group1_event","group1_nonevent","group2_event","group2_nonevent"))
  emit(key,as.vector(t(env$m))[i])
}
